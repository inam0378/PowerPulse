/* RestoPulse 1.7 — customer khata (credit), supplier khata, held tables and kitchen order tickets (KOT).
   One file shared by the PC server (Node) and the tablet version (browser). It only talks to a small
   storage interface, so both keep exactly the same rules:
     env.docs.all(coll) / get(coll, id) / put(coll, doc) / del(coll, id)
     env.now(), env.uuid(), env.fail(message), env.audit(user, action, detail)
     env.ordersBetween(fromTs, toTs) -> order objects (with status) */
(function (root) {
  "use strict";
  const PAY_NAMES = { cash: "Cash", card: "Card", wallet: "Mobile Wallet", bank: "Bank Transfer", khata: "Khata (credit)" };
  const SUP_CATS = ["Meat / Chicken", "Vegetables", "Groceries / Spices", "Packaging", "Dairy", "Beverages", "Gas / Fuel", "Other"];
  const SUP_METHODS = { cash: "Cash", bank: "Bank Transfer", wallet: "JazzCash / Easypaisa", cheque: "Cheque" };
  const pad = (n) => String(n).padStart(2, "0");
  const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
  const validDate = (s) => DATE_RE.test(String(s || "")) && ymd(new Date(s + "T12:00:00")) === s;
  const clean = (s, n) => String(s == null ? "" : s).replace(/\s+/g, " ").trim().slice(0, n);
  const money = (v) => Math.round(Number(v) || 0);
  // Pakistani numbers: 0300-1234567, +92 300 1234567 and 923001234567 are the same person
  function phoneKey(p) { let d = String(p || "").replace(/\D+/g, ""); if (d.startsWith("0092")) d = d.slice(2); if (d.startsWith("92") && d.length === 12) d = "0" + d.slice(2); return d; }
  const tableKey = (t) => clean(t, 12).toUpperCase();

  function create(env) {
    const D = env.docs, now = env.now, fail = env.fail;
    const sortBy = (a, f) => a.sort((x, y) => (f(x) < f(y) ? -1 : f(x) > f(y) ? 1 : 0));
    function nextNo(name) { const s = D.get("seq", name) || { id: name, n: 0 }; s.n += 1; D.put("seq", s); return s.n; }

    /* ---------------- customer khata ---------------- */
    const kEntries = (id) => D.all("kent").filter((e) => e.cust === id);
    function kBalance(c, entries) { return money(c.opening) + (entries || kEntries(c.id)).reduce((a, e) => a + money(e.amount), 0); }
    function kPublic(c, all) {
      const es = all ? all.filter((e) => e.cust === c.id) : kEntries(c.id);
      const last = es.reduce((m, e) => Math.max(m, e.ts), 0);
      return { id: c.id, name: c.name, phone: c.phone, address: c.address || "", opening: money(c.opening), created: c.created, balance: kBalance(c, es), last: last || null,
        credit: es.filter((e) => e.amount > 0).reduce((a, e) => a + e.amount, 0) + Math.max(0, money(c.opening)), paid: -es.filter((e) => e.amount < 0).reduce((a, e) => a + e.amount, 0) };
    }
    function khataList() { const all = D.all("kent"); return sortBy(D.all("kcust").map((c) => kPublic(c, all)), (c) => c.name.toLowerCase()); }
    function khataSave(u, p) {
      p = p || {};
      const name = clean(p.name, 60), phone = clean(p.phone, 20), key = phoneKey(phone);
      if (!name) fail("Enter the customer's full name.");
      if (key.length < 7) fail("Enter a valid phone number.");
      const same = D.all("kcust").find((c) => c.pkey === key && c.id !== p.id);
      if (same) fail(`This phone number is already saved for ${same.name}.`);
      let c = p.id ? D.get("kcust", String(p.id)) : null;
      if (p.id && !c) fail("Customer not found.");
      const opening = p.opening == null || p.opening === "" ? 0 : Number(p.opening);
      if (!Number.isFinite(opening) || Math.abs(opening) > 1e9) fail("Enter a valid opening balance.");
      if (!c) { c = { id: env.uuid(), created: now(), by: u.name, opening: money(opening) }; }
      else if (p.opening != null && p.opening !== "") c.opening = money(opening);
      Object.assign(c, { name, phone, pkey: key, address: clean(p.address, 160) });
      D.put("kcust", c); env.audit(u.name, p.id ? "khata.edit" : "khata.add", { id: c.id, name });
      return kPublic(c);
    }
    function khataFind(id) { const c = D.get("kcust", String(id || "")); if (!c) fail("Customer not found in Khata Accounts. Please add/register this customer in Khata first before charging to credit."); return c; }
    function khataLedger(id) {
      const c = khataFind(id); let bal = money(c.opening);
      const rows = sortBy(kEntries(c.id), (e) => e.ts).map((e) => { bal += money(e.amount); return { ...e, balance: bal }; });
      return { customer: kPublic(c), opening: money(c.opening), rows };
    }
    // business day: a restaurant open 4 PM to 4 AM sets dayStart = 4, so sales after midnight still count for the evening they belong to
    const dayShift = () => Math.max(0, Math.min(10, Math.round(+(env.dayStart ? env.dayStart() : 0) || 0))) * 36e5;
    const bizToday = () => ymd(new Date(now() - dayShift()));
    function khataPayment(u, p) {
      p = p || {}; const c = khataFind(p.id), amt = money(p.amount);
      if (!(amt > 0)) fail("Enter the amount received.");
      if (amt > 1e9) fail("The amount is too large.");
      const method = SUP_METHODS[p.method] ? p.method : "cash";
      const date = p.date && validDate(p.date) ? p.date : bizToday();
      if (date > ymd(new Date(now()))) fail("The date cannot be in the future.");
      const ts = date === bizToday() ? now() : Date.parse(date + "T12:00:00");
      const e = { id: env.uuid(), cust: c.id, ts, kind: "payment", amount: -amt, method, note: clean(p.note, 120), by: u.name, receipt: "PAY-" + String(nextNo("kpay")).padStart(5, "0") };
      D.put("kent", e); env.audit(u.name, "khata.payment", { id: c.id, amount: amt });
      return khataLedger(c.id);
    }
    function khataDeleteEntry(u, id) {
      const e = D.get("kent", String(id || "")); if (!e) fail("Entry not found.");
      if (e.kind !== "payment") fail("Bills on khata are removed by voiding the order in Orders.");
      D.del("kent", e.id); env.audit(u.name, "khata.payment.delete", { id: e.id, amount: e.amount });
      return khataLedger(e.cust);
    }
    // called while an order is being saved with payment "Khata (credit)"
    function khataSale(u, id, ord) {
      const c = khataFind(id), prev = kBalance(c);
      const e = { id: env.uuid(), cust: c.id, ts: ord.ts, kind: "sale", amount: money(ord.total), orderId: ord.id, orderNo: ord.no, type: ord.type, by: u.name, receipt: "INV-" + String(ord.no).padStart(6, "0") };
      D.put("kent", e);
      return { id: c.id, name: c.name, phone: c.phone, prev, balance: prev + e.amount };
    }
    function khataVoid(u, ord) {
      const e = D.all("kent").find((x) => x.orderId === ord.id && x.kind === "sale"); if (!e) return;
      if (D.all("kent").some((x) => x.orderId === ord.id && x.kind === "void")) return;
      D.put("kent", { id: env.uuid(), cust: e.cust, ts: now(), kind: "void", amount: -e.amount, orderId: ord.id, orderNo: ord.no, type: ord.type, by: u.name, receipt: e.receipt, note: "Order voided" });
    }

    /* ---------------- supplier khata ---------------- */
    const sEntries = (id) => D.all("sent").filter((e) => e.sup === id);
    function sPublic(s, all) {
      const es = all ? all.filter((e) => e.sup === s.id) : sEntries(s.id);
      const purchased = es.filter((e) => e.kind === "purchase").reduce((a, e) => a + e.amount, 0), paid = es.filter((e) => e.kind === "payment").reduce((a, e) => a + e.amount, 0);
      return { id: s.id, name: s.name, company: s.company || "", phone: s.phone || "", category: s.category, opening: money(s.opening), created: s.created,
        purchased, paid, balance: money(s.opening) + purchased - paid, last: es.reduce((m, e) => Math.max(m, e.ts), 0) || null };
    }
    function supList() { const all = D.all("sent"); return sortBy(D.all("sup").map((s) => sPublic(s, all)), (s) => s.name.toLowerCase()); }
    function supFind(id) { const s = D.get("sup", String(id || "")); if (!s) fail("Supplier not found."); return s; }
    function supSave(u, p) {
      p = p || {};
      const name = clean(p.name, 60); if (!name) fail("Enter the supplier's name.");
      const same = D.all("sup").find((s) => s.name.toLowerCase() === name.toLowerCase() && s.id !== p.id);
      if (same) fail("A supplier with this name already exists.");
      let s = p.id ? D.get("sup", String(p.id)) : null; if (p.id && !s) fail("Supplier not found.");
      const opening = p.opening == null || p.opening === "" ? 0 : Number(p.opening);
      if (!Number.isFinite(opening) || Math.abs(opening) > 1e9) fail("Enter a valid opening balance.");
      if (!s) s = { id: env.uuid(), created: now(), by: u.name, opening: money(opening) };
      else if (p.opening != null && p.opening !== "") s.opening = money(opening);
      Object.assign(s, { name, company: clean(p.company, 80), phone: clean(p.phone, 20), category: SUP_CATS.includes(p.category) ? p.category : "Other" });
      D.put("sup", s); env.audit(u.name, p.id ? "supplier.edit" : "supplier.add", { id: s.id, name });
      return sPublic(s);
    }
    function entryDate(p) {
      const today = bizToday(), date = p.date && validDate(p.date) ? p.date : today;
      if (date > ymd(new Date(now()))) fail("The date cannot be in the future.");
      return { date, ts: date === today ? now() : Date.parse(date + "T12:00:00") };
    }
    function supPurchase(u, p) {
      p = p || {}; const s = supFind(p.sup), amt = money(p.amount), paid = p.paid == null || p.paid === "" ? 0 : money(p.paid);
      if (!(amt > 0)) fail("Enter the total purchase amount.");
      if (amt > 1e9) fail("The amount is too large.");
      if (paid < 0 || paid > amt) fail("Amount paid now must be between 0 and the purchase amount.");
      const { date, ts } = entryDate(p), method = SUP_METHODS[p.method] ? p.method : "cash";
      const e = { id: env.uuid(), sup: s.id, kind: "purchase", date, ts, amount: amt, invoice: clean(p.invoice, 30), notes: clean(p.notes, 200), by: u.name };
      D.put("sent", e);
      if (paid > 0) D.put("sent", { id: env.uuid(), sup: s.id, kind: "payment", date, ts: ts + 1, amount: paid, method, notes: "Paid with purchase" + (e.invoice ? " · bill " + e.invoice : ""), link: e.id, by: u.name });
      env.audit(u.name, "supplier.purchase", { id: s.id, amount: amt, paid });
      return supLedger(s.id);
    }
    function supPayment(u, p) {
      p = p || {}; const s = supFind(p.sup), amt = money(p.amount);
      if (!(amt > 0)) fail("Enter the payment amount.");
      if (amt > 1e9) fail("The amount is too large.");
      const { date, ts } = entryDate(p);
      D.put("sent", { id: env.uuid(), sup: s.id, kind: "payment", date, ts, amount: amt, method: SUP_METHODS[p.method] ? p.method : "cash", notes: clean(p.notes, 200), by: u.name });
      env.audit(u.name, "supplier.payment", { id: s.id, amount: amt });
      return supLedger(s.id);
    }
    function supDeleteEntry(u, id) {
      const e = D.get("sent", String(id || "")); if (!e) fail("Entry not found.");
      D.del("sent", e.id); D.all("sent").filter((x) => x.link === e.id).forEach((x) => D.del("sent", x.id));
      env.audit(u.name, "supplier.entry.delete", { id: e.id, kind: e.kind, amount: e.amount });
      return supLedger(e.sup);
    }
    function supLedger(id) {
      const s = supFind(id); let bal = money(s.opening);
      const rows = sortBy(sEntries(s.id), (e) => e.ts).map((e) => { bal += e.kind === "purchase" ? e.amount : -e.amount; return { ...e, methodName: e.method ? SUP_METHODS[e.method] : "", balance: bal }; });
      return { supplier: sPublic(s), opening: money(s.opening), rows };
    }

    /* ---------------- held tables (Dine-In) and KOTs ---------------- */
    const tabs = () => sortBy(D.all("tab"), (t) => t.opened);
    const tabGet = (table) => D.get("tab", tableKey(table));
    function tabAdd(tab, priced, raw) {
      const mkey = (l) => [l.id, l.size || "", (l.addons || []).join(","), (l.mods || []).map((m) => m.m + ":" + m.n).join(","), l.note || ""].join("|");
      raw.forEach((l) => { const k = mkey(l), x = tab.raw.find((r) => mkey(r) === k); if (x) x.qty += l.qty; else tab.raw.push({ id: l.id, size: l.size || null, addons: l.addons || [], mods: l.mods || [], note: l.note || "", qty: l.qty }); });
      priced.forEach((l) => { const k = mkey({ ...l, mods: l.mods || [] }), x = tab.lines.find((r) => mkey({ ...r, mods: r.mods || [] }) === k); if (x) x.qty += l.qty; else tab.lines.push({ ...l }); });
      tab.total = tab.lines.reduce((a, l) => a + l.price * l.qty, 0); tab.updated = now();
    }
    function tabOpen(u, table, waiter) {
      const k = tableKey(table); let t = D.get("tab", k);
      if (!t) t = { id: k, table: clean(table, 12), waiterId: waiter.id, waiter: waiter.name, raw: [], lines: [], total: 0, kots: [], opened: now(), by: u.name };
      else { t.waiterId = waiter.id; t.waiter = waiter.name; }
      return t;
    }
    function kotCreate(u, tab, priced) {
      const no = nextNo("kot");
      const k = { id: "kot-" + no, no, table: tab.table, waiter: tab.waiter, ts: now(), by: u.name, done: null,
        lines: priced.map((l) => { const x = { name: l.name, qty: l.qty }; if (l.mods && l.mods.length) x.mods = l.mods; if (l.note) x.note = l.note; if (l.parts) x.parts = l.parts; return x; }) };
      D.put("kot", k);
      // keep a week of tickets
      const old = now() - 7 * 864e5; D.all("kot").filter((x) => x.ts < old && x.done).forEach((x) => D.del("kot", x.id));
      return k;
    }
    function kotDone(u, id, undo) { const k = D.get("kot", String(id || "")); if (!k) fail("Kitchen ticket not found."); if (undo) { k.done = null; k.doneBy = null; } else { k.done = now(); k.doneBy = u.name; } D.put("kot", k); return k; }
    function kotsForState(kitchen) { const since = now() - (kitchen ? 1 : 2) * 864e5; return sortBy(D.all("kot").filter((k) => !k.done || k.ts > since), (k) => k.ts); }

    /* ---------------- money summaries for Dashboard and Reports ---------------- */
    function between(start, end) { const h = dayShift(); return { t0: Date.parse(start + "T00:00:00") + h, t1: Date.parse(end + "T23:59:59.999") + h }; }
    function finance(start, end) {
      if (!validDate(start) || !validDate(end) || end < start) fail("Choose a valid date range.");
      const { t0, t1 } = between(start, end), ords = env.ordersBetween(t0, t1).filter((o) => o.status === "paid");
      const types = { "Dine-in": { type: "Dine-In", orders: 0, amount: 0 }, Takeaway: { type: "Take Away", orders: 0, amount: 0 }, Delivery: { type: "Home Delivery", orders: 0, amount: 0 } };
      let sales = 0, khataSales = 0, cashSales = 0;
      ords.forEach((o) => { const t = types[o.type] || types.Takeaway; t.orders++; t.amount += money(o.total); sales += money(o.total); if (o.pay === "khata") khataSales += money(o.total); else cashSales += money(o.total); });
      const sent = D.all("sent"), sups = new Map(D.all("sup").map((s) => [s.id, s]));
      const inRange = (e) => e.date >= start && e.date <= end;
      const purchases = sortBy(sent.filter((e) => e.kind === "purchase" && inRange(e)), (e) => e.ts).map((e) => ({ date: e.date, supplier: (sups.get(e.sup) || {}).name || "?", invoice: e.invoice || "", notes: e.notes || "", amount: e.amount }));
      const payments = sortBy(sent.filter((e) => e.kind === "payment" && inRange(e)), (e) => e.ts).map((e) => ({ date: e.date, supplier: (sups.get(e.sup) || {}).name || "?", method: SUP_METHODS[e.method] || "Cash", notes: e.notes || "", amount: e.amount }));
      const kent = D.all("kent"), recovered = -kent.filter((e) => e.kind === "payment" && e.ts >= t0 && e.ts <= t1).reduce((a, e) => a + e.amount, 0);
      const payable = supList().reduce((a, s) => a + Math.max(0, s.balance), 0), receivable = D.all("kcust").reduce((a, c) => a + Math.max(0, kBalance(c, kent.filter((e) => e.cust === c.id))), 0);
      const purchased = purchases.reduce((a, e) => a + e.amount, 0), supPaid = payments.reduce((a, e) => a + e.amount, 0);
      return { start, end, sales, orders: ords.length, byType: Object.values(types), cashSales, khataSales, purchases, payments, purchased, supPaid, payable, receivable, recovered,
        netCash: cashSales + recovered - supPaid, net: sales - supPaid };
    }
    function recentSupplier(n) { const sups = new Map(D.all("sup").map((s) => [s.id, s])); return sortBy(D.all("sent"), (e) => -e.ts).slice(0, n || 8).map((e) => ({ ts: e.ts, date: e.date, supplier: (sups.get(e.sup) || {}).name || "?", kind: e.kind, method: SUP_METHODS[e.method] || "", amount: e.amount })); }

    /* ---------------- statements (data for the PDF writer) ---------------- */
    const fmt = (n) => Math.round(n || 0).toLocaleString("en-US"), pkr = (n) => "PKR " + fmt(n);
    const dstr = (ts) => { const d = new Date(ts); return `${pad(d.getDate())}-${["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][d.getMonth()]}-${d.getFullYear()}`; };
    function statementSpec(kind, id, business) {
      if (kind === "khata") {
        const L = khataLedger(id), c = L.customer, TYPE = { "Dine-in": "Dine-In", Takeaway: "Take Away", Delivery: "Home Delivery" };
        const rows = [{ date: dstr(c.created), ref: "", what: "Opening balance", amount: L.opening, balance: L.opening }].concat(L.rows.map((e) => ({ date: dstr(e.ts), ref: e.receipt || "",
          what: e.kind === "sale" ? "Bill · " + (TYPE[e.type] || e.type || "") : e.kind === "void" ? "Bill voided" : "Payment received · " + (SUP_METHODS[e.method] || "Cash") + (e.note ? " · " + e.note : ""), amount: e.amount, balance: e.balance })));
        return { business, badge: "KHATA STATEMENT", title: "Khata statement: " + c.name, lines: [c.phone + (c.address ? "  ·  " + c.address : "")], file: `Khata_${c.name.replace(/[^A-Za-z0-9]+/g, "_")}_${ymd(new Date(now()))}.pdf`,
          tableTitle: "Bills and payments", rows,
          cols: [{ h: "Date", w: 75, v: (r) => r.date }, { h: "Receipt", w: 80, v: (r) => r.ref || "-" }, { h: "Details", w: 190, v: (r) => r.what }, { h: "Amount", w: 80, a: "r", v: (r) => (r.amount > 0 ? "+" : "") + fmt(r.amount) }, { h: "Balance", w: 90, a: "r", v: (r) => fmt(r.balance) }],
          total: null, summary: [["Total on credit", pkr(c.credit)], ["Total paid back", pkr(c.paid)], ["Balance owed", pkr(c.balance), c.balance > 0 ? "#b3261e" : "#17150f", true]] };
      }
      const L = supLedger(id), s = L.supplier;
      const rows = [{ date: s.created ? dstr(s.created) : "", what: "Opening balance", buy: 0, paid: 0, balance: L.opening }].concat(L.rows.map((e) => ({ date: dstr(Date.parse(e.date + "T12:00:00")),
        what: e.kind === "purchase" ? [e.notes || "Purchase", e.invoice ? "bill " + e.invoice : ""].filter(Boolean).join(" · ") : "Payment · " + (e.methodName || "Cash") + (e.notes ? " · " + e.notes : ""),
        buy: e.kind === "purchase" ? e.amount : 0, paid: e.kind === "payment" ? e.amount : 0, balance: e.balance })));
      return { business, badge: "SUPPLIER STATEMENT", title: "Supplier statement: " + s.name, lines: [[s.company, s.category, s.phone].filter(Boolean).join("  ·  ")], file: `Supplier_${s.name.replace(/[^A-Za-z0-9]+/g, "_")}_${ymd(new Date(now()))}.pdf`,
        tableTitle: "Purchases and payments", rows,
        cols: [{ h: "Date", w: 75, v: (r) => r.date }, { h: "Details", w: 215, v: (r) => r.what }, { h: "Purchase", w: 75, a: "r", v: (r) => (r.buy ? fmt(r.buy) : "") }, { h: "Paid", w: 70, a: "r", v: (r) => (r.paid ? fmt(r.paid) : "") }, { h: "Payable", w: 80, a: "r", v: (r) => fmt(r.balance) }],
        total: ["Total", "", fmt(s.purchased), fmt(s.paid), fmt(s.balance)], summary: [["Total purchased", pkr(s.purchased)], ["Total paid", pkr(s.paid)], ["Payable balance", pkr(s.balance), s.balance > 0 ? "#b3261e" : "#17150f", true]] };
    }

    return { statementSpec, khataList, khataSave, khataLedger, khataPayment, khataDeleteEntry, khataSale, khataVoid, khataFind,
      supList, supSave, supPurchase, supPayment, supDeleteEntry, supLedger,
      tabs, tabGet, tabOpen, tabAdd, kotCreate, kotDone, kotsForState, tableKey,
      finance, recentSupplier, SUP_CATS, SUP_METHODS, PAY_NAMES, validDate, ymd, phoneKey };
  }
  const api = { create, PAY_NAMES, SUP_CATS, SUP_METHODS, phoneKey };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.RPEXT = api;
})(typeof self !== "undefined" ? self : this);
