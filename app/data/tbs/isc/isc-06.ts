import type { TbsQuestion } from "~/exam/simulation/types";
import {
  ANY_TIMES,
  SCROLL,
  cell,
  decimals,
  exhibit,
  fields,
  grid,
  head,
  num,
  ol,
  p,
  pick,
  picker,
  review,
  rfields,
  rp,
  segment,
  table,
  ul,
} from "../build";

/**
 * ISC task-based simulations TBS-ISC-00051 to TBS-ISC-00060: keys and
 * SQL queries in a procure-to-pay database, application controls,
 * availability measures, data governance, firewall rules, segregation of
 * duties, penetration testing, cryptography, incident response metrics, and
 * reporting considerations in a SOC 2 examination.
 */

const DRS =
  "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].";

/* ---- TBS-ISC-00051: procure-to-pay database: keys, results and exceptions */

const KEY_ROLE = [
  "Primary key",
  "Foreign key",
  "Alternate key (a candidate key not chosen as the primary key)",
  "Part of a composite primary key, and a foreign key",
  "Part of a composite primary key, but not a foreign key",
  "Not a key",
];
const keyRole = picker(KEY_ROLE);

const RELATIONSHIP = ["One-to-one", "One-to-many", "Many-to-many"];
const relationship = picker(RELATIONSHIP);

const LIBRARY_QUERY = [
  "Query A",
  "Query B",
  "Query C",
  "Query D",
  "Query E",
  "Query F",
  "Query G",
  "Query H",
  "None of the queries",
];
const libraryQuery = picker(LIBRARY_QUERY);

/* ---- TBS-ISC-00052: application controls in order to cash --------------- */

const EDIT_CHECKS = [
  "Validity check",
  "Range or limit check",
  "Reasonableness check",
  "Completeness check",
  "Check digit",
  "Sequence check",
  "Duplicate check",
];
const editCheck = picker(EDIT_CHECKS);

const CONTROL_TYPE = ["Input control", "Processing control", "Output control"];
const controlType = picker(CONTROL_TYPE);

/* ---- TBS-ISC-00053: availability, SLA credits, MTBF and MTTR ------------- */

const EXCLUSION = [
  "Consistent with the SLA",
  "Not consistent: none of the outage may be excluded",
  "Not consistent: only part of the outage may be excluded",
];
const exclusion = picker(EXCLUSION);

const IMPROVEMENT = [
  "Raises the MTBF",
  "Lowers the MTTR",
  "Neither: it limits data loss, not downtime",
];
const improvement = picker(IMPROVEMENT);

/* ---- TBS-ISC-00054: data governance -------------------------------------- */

const DIMENSION = ["Accuracy", "Completeness", "Consistency", "Timeliness", "Validity", "Uniqueness"];
const dimension = picker(DIMENSION);

/* ---- TBS-ISC-00055: firewall rule review --------------------------------- */

const RULE_FINDING = [
  "Complies with the standard",
  "Uses Any where the standard does not allow it",
  "Admits internet traffic the standard does not allow",
  "Allows administrative access from a source other than the jump host",
  "Permits a cleartext protocol",
  "Logging is turned off",
  "Never takes effect, because an earlier rule matches its traffic first",
  "Ends the rule base without denying all other traffic",
];
const ruleFinding = picker(RULE_FINDING);

const TRACE = [
  "Permitted by rule 1",
  "Permitted by rule 6",
  "Permitted by rule 8",
  "Permitted by rule 10",
  "Denied by rule 9",
  "Denied, because no rule matches",
];
const trace = picker(TRACE);

/* ---- TBS-ISC-00056: segregation of duties in ERP roles ------------------- */

const CONFLICT = [
  "No conflict",
  "C1: vendor master and AP invoices",
  "C2: AP invoices and payment release",
  "C3: purchase orders and goods receipts",
  "C4: cash receipts and credit memos",
  "C5: posting and approving journal entries",
  "C6: user access and business functions",
];
const conflict = picker(CONFLICT);

const COMPENSATE = [
  "Compensates for the conflict",
  "Does not compensate: performed by the person who holds the conflict",
  "Does not compensate: relies on a list prepared by the person who holds the conflict",
  "Does not compensate: not precise or frequent enough to catch the problem",
  "Does not compensate: addresses a different risk",
];
const compensate = picker(COMPENSATE);

/* ---- TBS-ISC-00057: penetration testing ---------------------------------- */

const TEST_TYPE = [
  "Black-box test, external",
  "Gray-box test, external",
  "White-box test, external",
  "Black-box test, internal",
  "Gray-box test, internal",
  "White-box test, internal",
  "Vulnerability scan, not a penetration test",
];
const testType = picker(TEST_TYPE);

/* ---- TBS-ISC-00058: cryptography in practice ----------------------------- */

const KEY_USED = [
  "Corrigan's private key",
  "Corrigan's public key",
  "First Harbor's private key",
  "First Harbor's public key",
  "The AES key generated for the file",
  "No key: a hash function only",
];
const keyUsed = picker(KEY_USED);

const KEY_FINDING = [
  "Sound key management practice",
  "Weakness: the key is kept with the data it protects",
  "Weakness: one person controls both the data and its keys",
  "Weakness: the key was not replaced after a suspected compromise",
  "Weakness: the encryption algorithm is obsolete",
  "Weakness: the key has no backup, so the data could be lost",
];
const keyFinding = picker(KEY_FINDING);

/* ---- TBS-ISC-00059: incident response metrics ---------------------------- */

const TARGETS = [
  "Met both targets",
  "Missed the response target only",
  "Missed the containment target only",
  "Missed both targets",
];
const targets = picker(TARGETS);

const COMPLIANCE = [
  "Met",
  "Not met: done later than the plan allows",
  "Not met: not done",
  "Not met: done for only some of those covered",
  "Not met: done by someone other than the role the plan assigns",
  "Not required: the requirement does not cover the incident",
];
const compliance = picker(COMPLIANCE);

/* ---- TBS-ISC-00060: reporting considerations in a SOC 2 examination ------ */

const MATTER_EFFECT = [
  "Described in the description with its date and the controls before and after it; the opinion is not modified",
  "The opinion on the description is qualified for the omission",
  "The opinion on the description is adverse",
  "Evaluated for its effect on the description, as a system incident, and on the opinions on the controls",
  "Disclosed as an event after the period, by management or else in the service auditor's report; the opinions are not affected",
  "No effect on the description or the report",
  "Discussed with management to decide whether the report already issued must be revised",
];
const matterEffect = picker(MATTER_EFFECT);


export const simulations: TbsQuestion[] = [
  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-ISC-00051",
    title: "Procure-to-pay database: keys, relationships, query results and exception queries",
    blueprint: "I-B",
    skill: "Application",
    reference: "/isc/data-management/sql-joins-and-query-review",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "extract",
        "ERP Extract",
        p(
          "**Tamsworth Valve Co.**\n**ERP procurement tables, Norwell plant: extract of all rows**\nRun January 12, Year 3. The tables hold no other rows.",
        ),
        p("**Vendors**"),
        table(
          ["VendorID", "VendorName", "BankAccount", "Status"],
          [
            ["2010", "Garrowby Steel Service", "4410-2287", "Active"],
            ["2020", "Hesketh Seal Works", "5521-0934", "Active"],
            ["2030", "Kestridge Castings", "6630-4415", "Active"],
            ["2040", "Varrow Industrial Supply", "5521-0934", "Active"],
            ["2050", "Selbourne Machining", "7745-1102", "Inactive"],
            ["2060", "Oakhaven Freight Lines", "NULL", "Active"],
          ],
          { align: ["right", "left", "left", "left"] },
        ),
        p("**PurchaseOrders**"),
        table(
          ["PONumber", "VendorID", "OrderDate", "POAmount"],
          [
            ["81001", "2010", "Oct. 3, Year 2", "18000"],
            ["81002", "2020", "Oct. 3, Year 2", "6500"],
            ["81003", "2030", "Oct. 17, Year 2", "24000"],
            ["81004", "2010", "Nov. 7, Year 2", "10000"],
            ["81005", "2040", "Nov. 21, Year 2", "12000"],
            ["81006", "2050", "Dec. 2, Year 2", "3800"],
          ],
          { align: ["right", "right", "left", "right"] },
        ),
        p("**Invoices**"),
        table(
          ["InvoiceID", "VendorID", "PONumber", "VendorInvoiceNo", "Amount", "Status"],
          [
            ["5101", "2010", "81001", "GS-1182", "10000", "Paid"],
            ["5102", "2010", "81001", "GS-1206", "8000", "Paid"],
            ["5103", "2020", "81002", "3307", "6500", "Paid"],
            ["5104", "2030", "81003", "3307", "14000", "Approved"],
            ["5105", "2030", "81003", "3341", "12500", "Approved"],
            ["5106", "2060", "NULL", "OF-0419", "2150", "Paid"],
            ["5107", "2040", "81050", "VIS-2291", "7400", "Approved"],
            ["5108", "2040", "81005", "VIS-2304", "11600", "Open"],
            ["5109", "2010", "81004", "GS-1251", "10000", "Open"],
            ["5110", "2050", "81006", "SM-077", "3800", "Paid"],
          ],
          { align: ["right", "right", "right", "left", "right", "left"] },
        ),
        p("**VendorCommodities**"),
        table(
          ["VendorID", "CommodityCode"],
          [
            ["2010", "FST"],
            ["2010", "STL"],
            ["2020", "SEA"],
            ["2030", "CST"],
            ["2030", "STL"],
            ["2040", "FST"],
            ["2040", "SEA"],
            ["2050", "MCH"],
          ],
          { align: ["right", "left"] },
        ),
        p("NULL marks a value that is missing. It is not zero and not blank text."),
      ),
      exhibit(
        "fields",
        "Email from ERP Application Analyst",
        fields(
          ["From:", "Tobias Wrenn, ERP Application Analyst, Tamsworth Valve Co."],
          ["To:", "Internal audit"],
          ["Sent:", "January 12, Year 3"],
          ["Subject:", "Norwell procurement extract"],
        ),
        p(
          "The Norwell extract you asked for is attached. Here is what each field holds and what the ERP checks when a record is saved. Amounts are in whole dollars.",
        ),
        table(
          ["Table and field", "What it holds"],
          [
            [
              "Vendors.VendorID",
              "Number the ERP assigns when a vendor record is created. Every vendor has one, it is never reused, and no two vendors share one.",
            ],
            ["Vendors.VendorName", "The vendor's legal name, as on its Form W-9."],
            [
              "Vendors.BankAccount",
              "The account that receives the vendor's ACH payments, or NULL for a vendor paid by check. A change needs treasury's approval in the ERP.",
            ],
            ["Vendors.Status", "Active or Inactive. An inactive vendor cannot be chosen on a new purchase order."],
            [
              "PurchaseOrders.PONumber",
              "Number the ERP assigns in sequence when a buyer saves an order. Every order has one, and no two orders share one.",
            ],
            [
              "PurchaseOrders.VendorID",
              "The vendor the order is placed with. The ERP accepts only a VendorID that is in Vendors.",
            ],
            ["PurchaseOrders.POAmount", "Total value of the order as approved."],
            [
              "Invoices.InvoiceID",
              "Number the ERP assigns when an accounts payable clerk enters an invoice. Every invoice has one, and no two invoices share one.",
            ],
            ["Invoices.VendorID", "The vendor that sent the invoice. The ERP accepts only a VendorID that is in Vendors."],
            [
              "Invoices.PONumber",
              "The order billed, keyed by the clerk from the vendor's invoice. A vendor that ships an order in parts bills each shipment on a separate invoice, and an invoice bills one order at most. NULL for services bought without an order, such as freight. The ERP does not check the number against PurchaseOrders.",
            ],
            [
              "Invoices.VendorInvoiceNo",
              "The number printed on the vendor's invoice. Each vendor numbers its own invoices, so two vendors can use the same number.",
            ],
            ["Invoices.Status", "Open when entered, Approved when cleared for payment, Paid once paid."],
            [
              "VendorCommodities.VendorID and CommodityCode",
              "One row for each commodity a vendor is approved to supply. A vendor can be approved for several commodities, and a commodity can have several approved vendors. VendorID must be in Vendors, and CommodityCode must be on the commodity list in the Commodities table (FST fasteners, STL steel bar and plate, SEA seals, CST castings, MCH machined parts). The pair of VendorID and CommodityCode identifies each row, and the ERP rejects a second row with the same pair.",
            ],
          ],
          { widths: [210, null] },
        ),
        p("The extract comes from the ERP's reporting copy, which is refreshed each night. Commodities is not in the extract."),
        p("Tobias"),
      ),
      exhibit(
        "library",
        "Query Library",
        p("**Tamsworth Valve Co.**\n**Internal audit: draft exception queries for the Year 2 purchasing analytics**"),
        p("**Query A**\nSELECT InvoiceID, VendorID, Amount\nFROM Invoices\nWHERE PONumber IS NULL"),
        p(
          "**Query B**\nSELECT BankAccount, COUNT(\\*) AS VendorCount\nFROM Vendors\nWHERE BankAccount IS NOT NULL\nGROUP BY BankAccount\nHAVING COUNT(\\*) > 1",
        ),
        p(
          "**Query C**\nSELECT i.InvoiceID, i.VendorID, i.Amount\nFROM Invoices AS i\nLEFT JOIN PurchaseOrders AS po ON i.PONumber = po.PONumber\nWHERE po.PONumber IS NULL",
        ),
        p(
          "**Query D**\nSELECT po.PONumber, po.POAmount, i.InvoiceID, i.Amount\nFROM PurchaseOrders AS po\nINNER JOIN Invoices AS i ON po.PONumber = i.PONumber\nWHERE i.Amount > po.POAmount",
        ),
        p(
          "**Query E**\nSELECT InvoiceID, VendorID, Amount\nFROM Invoices\nWHERE PONumber NOT IN (SELECT PONumber FROM PurchaseOrders)",
        ),
        p(
          "**Query F**\nSELECT VendorID, COUNT(DISTINCT BankAccount) AS Accounts\nFROM Vendors\nGROUP BY VendorID\nHAVING COUNT(DISTINCT BankAccount) > 1",
        ),
        p(
          "**Query G**\nSELECT po.PONumber, po.POAmount, SUM(i.Amount) AS Invoiced\nFROM PurchaseOrders AS po\nINNER JOIN Invoices AS i ON po.PONumber = i.PONumber\nGROUP BY po.PONumber, po.POAmount\nHAVING SUM(i.Amount) > po.POAmount",
        ),
        p(
          "**Query H**\nSELECT i.InvoiceID, i.VendorID, i.Amount\nFROM Invoices AS i\nINNER JOIN PurchaseOrders AS po ON i.PONumber = po.PONumber\nWHERE po.PONumber IS NULL",
        ),
      ),
    ],
    body: [
      p(
        "Tamsworth Valve Co. manufactures industrial valves at four plants, and its ERP's procurement module records the vendors, purchase orders and vendor invoices of all of them. You are a staff auditor in Tamsworth's internal audit department, preparing data analytics for the audit of purchasing and payables for the year ended December 31, Year 2. Before any query is run against the full ERP, the audit manager has asked you to work with an extract for the Norwell plant, which opened in October, Year 2, and whose tables are small enough to check by hand.",
      ),
      p(
        "**Part 1.** Using the exhibits, select in column B the role that each field in column A plays in the design of the database. " +
          ANY_TIMES,
      ),
      grid("keys", [400, 415], [
        [head("Field"), head("Role")],
        [
          cell("PurchaseOrders.PONumber"),
          keyRole(
            "Primary key",
            "PONumber is required, assigned by the ERP, and never shared by two orders, so it identifies each purchase order: the primary key. The same number in Invoices plays a different role, pointing to an order rather than identifying one.",
          ),
        ],
        [
          cell("PurchaseOrders.VendorID"),
          keyRole(
            "Foreign key",
            "VendorID in PurchaseOrders holds the primary key of Vendors, and the ERP accepts only a VendorID that is there, so it is a foreign key linking each order to its vendor. It cannot identify an order: vendor 2010 has two, 81001 and 81004.",
          ),
        ],
        [
          cell("Invoices.VendorInvoiceNo"),
          keyRole(
            "Not a key",
            "Each vendor numbers its own invoices, so the number can repeat: 3307 is on Hesketh's invoice 5103 and on Kestridge's invoice 5104. A field that can repeat cannot be a primary or alternate key, and this one points to no other table, so it is not a key.",
          ),
        ],
        [
          cell("VendorCommodities.VendorID"),
          keyRole(
            "Part of a composite primary key, and a foreign key",
            "The table has no identifier of its own: the pair of VendorID and CommodityCode identifies each row, so the pair is a composite primary key. VendorID must also be in Vendors, which makes it a foreign key too. Alone it identifies nothing, since vendor 2010 has two rows.",
          ),
        ],
      ]),
      p("Then select in column B the relationship between the records of each pair in column A. " + ANY_TIMES),
      grid("relationships", [400, 415], [
        [head("Records"), head("Relationship")],
        [
          cell("Purchase orders and invoices"),
          relationship(
            "One-to-many",
            "An order can be billed on several invoices, as 81001 is on 5101 and 5102, but each invoice bills one order at most. That is one-to-many, with the foreign key, PONumber, on the many side in Invoices.",
          ),
        ],
        [
          cell("Vendors and commodities"),
          relationship(
            "Many-to-many",
            "A vendor can be approved for several commodities (vendor 2010 for FST and STL), and a commodity can have several vendors (STL has 2010 and 2030). A many-to-many relationship needs a junction table, and VendorCommodities is that table, turning it into two one-to-many relationships.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Each query in column A was run exactly as written against the tables in the *ERP Extract* exhibit. For each query, enter in column C the result that column B describes.",
      ),
      ul("Enter whole numbers.", "If a count or total is zero, or a query returns no rows, enter a zero."),
      grid("results", [500, 140, 175], [
        [head("Query"), head("Enter"), head("Result")],
        [
          cell("SELECT COUNT(\\*) FROM Invoices AS i INNER JOIN PurchaseOrders AS po ON i.PONumber = po.PONumber"),
          cell("Value returned"),
          num(
            8,
            "An inner join keeps only the invoices whose PONumber matches an order. Invoice 5106 has a NULL PONumber, which matches nothing, and invoice 5107 cites 81050, which is not in PurchaseOrders, so both drop out and 8 of the 10 invoices remain. Orders 81001 and 81003 each appear twice, so the count is of invoices, not of the 6 orders.",
          ),
        ],
        [
          cell("SELECT SUM(Amount) FROM Invoices WHERE Status IN ('Open', 'Approved') AND Amount >= 10000"),
          cell("Value returned ($)"),
          num(
            48100,
            "IN keeps the Open and Approved invoices, and >= keeps an amount of exactly $10,000. That leaves 5104 ($14,000), 5105 ($12,500), 5108 ($11,600) and 5109 ($10,000): $48,100. Invoice 5101 is also $10,000 but is Paid; reading >= as > drops 5109 and gives $38,100.",
          ),
        ],
        [
          cell("SELECT VendorID, SUM(Amount) AS Total FROM Invoices GROUP BY VendorID HAVING SUM(Amount) > 20000"),
          cell("Number of rows returned"),
          num(
            2,
            "Totals by vendor: 2010, $10,000 + $8,000 + $10,000 = $28,000; 2020, $6,500; 2030, $14,000 + $12,500 = $26,500; 2040, $7,400 + $11,600 = $19,000; 2050, $3,800; and 2060, $2,150. HAVING keeps the groups over $20,000, vendors 2010 and 2030, so 2 rows. No single invoice exceeds $20,000, so the same test in WHERE would return no rows.",
          ),
        ],
        [
          cell("SELECT COUNT(DISTINCT PONumber) FROM Invoices"),
          cell("Value returned"),
          num(
            7,
            "COUNT(DISTINCT) counts each different value once and ignores NULLs. The invoices carry 81001, 81002, 81003, 81004, 81005, 81006 and 81050, which is 7 values; 5106's NULL is not counted. That is one more than the 6 orders, because 81050 matches none of them.",
          ),
        ],
      ]),
      p(
        "**Part 3.** The audit manager wants one query for each exception in column A. Select in column B the query in the *Query Library* exhibit that returns exactly the records the exception describes, no more and no fewer, whatever rows the tables hold. If no query in the library does, select None of the queries. " +
          ANY_TIMES,
      ),
      grid("exceptions", [520, 295], [
        [head("Exception"), head("Query")],
        [
          cell("Invoices that cite no purchase order on file, because the PO number is missing or matches no order"),
          libraryQuery(
            "Query C",
            "The left join keeps every invoice, and one whose PONumber is NULL or matches no order comes back with a NULL po.PONumber, which WHERE keeps: 5106 and 5107. Query A finds only the missing numbers, and Query E only the unmatched ones, because NOT IN is unknown, not true, for a NULL PONumber. Query H's inner join has already dropped both.",
          ),
        ],
        [
          cell("Bank accounts recorded for more than one vendor"),
          libraryQuery(
            "Query B",
            "Grouping vendors by bank account and keeping the groups with COUNT(\\*) > 1 lists each account held by more than one vendor: 5521-0934, for Hesketh Seal Works and Varrow Industrial Supply. WHERE BankAccount IS NOT NULL stops vendors paid by check forming a group of their own. Query F groups by vendor, and a vendor has one BankAccount field, so it can never return a row.",
          ),
        ],
        [
          cell("Purchase orders billed for more than the amount of the order"),
          libraryQuery(
            "Query G",
            "Joining orders to their invoices, grouping by order, and comparing the total billed with POAmount in HAVING finds order 81003: $14,000 + $12,500 = $26,500 billed against $24,000. Query D tests each invoice on its own, and neither of 81003's invoices exceeds $24,000, so it misses the order.",
          ),
        ],
      ]),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-ISC-00052",
    title: "Application controls in order to cash: edit checks and input, processing and output controls",
    blueprint: "I-A-2",
    skill: "Application",
    reference: "/isc/information-systems/enterprise-and-accounting-information-systems",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "narrative",
        "Order-to-Cash Process Narrative",
        p("**Bellhaven Restaurant Supply Co.**\n**Order to cash in the ERP system, prepared by internal audit, September, Year 2**"),
        ol(
          "Customer service representatives (CSRs) take orders by phone, email, and fax from about 2,800 restaurants and key them into the ERP order entry screen. Each customer is identified by its customer number.",
          "The ERP releases each saved order to the warehouse management system (WMS). The warehouse picks and ships the order, and the WMS gives each shipment confirmation the next number in a single series and sends the confirmations to the ERP in a file every hour.",
          "Each night, the ERP billing run creates an invoice for each shipment confirmation received, prices it, adds sales tax, and posts it to accounts receivable.",
          "Invoices are emailed to customers the next morning. Customer payments arrive through a lockbox at Cedar Valley Bank, which sends a file of the day's receipts that the ERP posts automatically.",
        ),
      ),
      exhibit(
        "field-settings",
        "Order Entry Field Settings",
        p("**ERP order entry screen: current field settings, September, Year 2**"),
        table(
          ["Field", "Current setting"],
          [
            ["Customer number", "Six digits, assigned in sequence when a customer is set up. Must match an active customer in the customer master. Has no check digit."],
            ["Customer purchase order number", "Required. Not compared with earlier orders."],
            ["Ship-to address", "Optional. Left blank unless the CSR selects one of the customer's locations."],
            ["Product code", "Free text of up to 12 characters. Not compared with the item master."],
            ["Quantity (cases)", "Whole number from 1 to 9,999. Restaurant chains regularly order 2,000 or more cases of a single item."],
            ["Line discount (%)", "Any number from 0 to 100. The pricing policy allows line discounts of 0% to 15%; anything larger must be given as a credit memo approved by the sales vice president."],
            ["Credit status", "Not checked. Each customer's credit limit is held in the customer master."],
          ],
          { widths: [230, null] },
        ),
      ),
      exhibit(
        "error-log",
        "Error Log",
        p("**Order-to-cash errors reported to internal audit, January to August, Year 2**"),
        table(
          ["No.", "Date", "What happened"],
          [
            ["1", "Mar. 4", "A CSR keyed customer number 418263 instead of 481263. Number 418263 belongs to another active restaurant, which received the order and was billed for it."],
            ["2", "Mar. 19", "A CSR keyed 1,500 cases of napkins for Pell Street Diner, a single-location restaurant whose largest order of any item in two years was 40 cases. The order was picked and loaded before the driver questioned it."],
            ["3", "Apr. 2", "A CSR keyed a line discount of 85% instead of 8.5% on a $6,400 order line, and the order was invoiced at the lower price."],
            ["4", "Apr. 22", "An order for a customer with four locations was saved without a ship-to address and sat in the warehouse for three days."],
            ["5", "May 6", "Shipment confirmations 50412 and 50413 were in an hourly file that failed to load into the ERP. The goods were shipped but never billed, and no one noticed until the customer asked for an invoice three weeks later."],
            ["6", "Jun. 10", "A CSR entered product code FS-2210, which was discontinued and deleted from the item master in January. The warehouse could not pick it, and the order sat for two days."],
            ["7", "Jul. 15", "Harbor Grill faxed and emailed the same order, with its purchase order number 88-1043 on both. Two CSRs each entered it, and the restaurant received two deliveries."],
            ["8", "Aug. 27", "A $3,800 order was released for Larch & Pine Bistro, whose balance was $24,300 against its $25,000 credit limit. The account later went 120 days past due."],
          ],
          { widths: [50, 80, null] },
        ),
      ),
    ],
    body: [
      p(
        "Bellhaven Restaurant Supply Co. distributes food-service supplies to restaurants from two warehouses and records sales in an ERP system. You are on Bellhaven's internal audit team, recommending application controls for the order-to-cash process after the errors reported in Year 2.",
      ),
      p(
        "**Part 1.** For each error in the *Error Log* exhibit, select in column B the check that the ERP system should perform to stop or reveal that kind of error. Consider the *Order Entry Field Settings* exhibit, which shows the checks the system performs today. " +
          ANY_TIMES,
      ),
      grid("edit-checks", [470, 345], [
        [head("Error"), head("Check")],
        [
          cell("1. Customer number keyed with two digits transposed"),
          editCheck(
            "Check digit",
            "A check digit is computed by formula from the other digits of an identification number, so a transposition produces a number whose last digit fails the formula. The validity check already in place could not help: 418263 is a real, active customer.",
          ),
        ],
        [
          cell("2. 1,500 cases of napkins for Pell Street Diner"),
          editCheck(
            "Reasonableness check",
            "A reasonableness check compares an entry with what is expected for the case, here the customer's ordering history of no more than 40 cases. A range check would not work: 1,500 is within the field's 1 to 9,999 range, and chains legitimately order 2,000 cases or more, so no single bound fits every customer.",
          ),
        ],
        [
          cell("3. Line discount of 85% instead of 8.5%"),
          editCheck(
            "Range or limit check",
            "The pricing policy sets the bounds, 0% to 15%, but the field accepts anything from 0 to 100. A range check set to the policy's bounds would reject 85% at entry.",
          ),
        ],
        [
          cell("4. Order saved without a ship-to address"),
          editCheck(
            "Completeness check",
            "A completeness check refuses to save a record until required fields are filled in. The ship-to address is optional today, so a blank one goes through.",
          ),
        ],
        [
          cell("5. Shipment confirmations 50412 and 50413 never billed"),
          editCheck(
            "Sequence check",
            "Shipment confirmations are numbered in a single series, so a sequence check in the billing run would list 50412 and 50413 as gaps the day the file failed. A completeness check concerns blank fields within a record, not records missing from a series.",
          ),
        ],
        [
          cell("6. Discontinued product code FS-2210 accepted"),
          editCheck(
            "Validity check",
            "A validity check compares an entry with a list of valid values, here the active codes in the item master. The field is free text and is not compared with the master, so a deleted code goes through.",
          ),
        ],
        [
          cell("7. Harbor Grill's order entered twice"),
          editCheck(
            "Duplicate check",
            "A duplicate check rejects a transaction already entered, for example by comparing the customer and purchase order number with earlier orders. Both entries were valid, complete, and reasonable, so only a duplicate check would stop the second one.",
          ),
        ],
        [
          cell("8. Order released for Larch & Pine Bistro"),
          editCheck(
            "Range or limit check",
            "A limit check compares the order plus the open balance with the customer's credit limit: $24,300 + $3,800 = $28,100, more than the $25,000 limit, so the order would be held. Credit status is not checked today.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Internal audit also tested the controls described in column A. Select in column B whether each is an input control, a processing control, or an output control. " +
          ANY_TIMES,
      ),
      grid("control-types", [560, 255], [
        [head("Control"), head("Type")],
        [
          cell(
            "The ERP holds any order over $10,000 until the sales manager approves it on screen; the order cannot be released to the warehouse before approval.",
          ),
          controlType(
            "Input control",
            "Approval before an order enters the process makes sure the data entered is authorized, which is what input controls do. It acts at entry, before any processing or output.",
          ),
        ],
        [
          cell(
            "The billing run carries the count and dollar total of the shipment confirmations it received from pricing to tax to posting, and stops with an alert if any step's totals differ from the step before.",
          ),
          controlType(
            "Processing control",
            "Comparing totals from one processing step to the next is a run-to-run total, a processing control: it shows that nothing was lost or added while the data was processed.",
          ),
        ],
        [
          cell(
            "Before posting, the billing run recomputes each invoice line's price from the price list in effect on the ship date and holds any invoice whose price differs.",
          ),
          controlType(
            "Processing control",
            "Recomputing results during the billing run checks that the data is processed correctly. The prices were not keyed by a person at this point, so this is not an input control.",
          ),
        ],
        [
          cell(
            "Each morning, before invoices are emailed, the billing supervisor agrees the total of the invoice register to the WMS shipped-value report, investigates differences, and sends the register only to accounts receivable and the controller.",
          ),
          controlType(
            "Output control",
            "Reconciling output to its input and limiting who receives a report are output controls: they make sure output is complete and accurate and reaches only authorized recipients.",
          ),
        ],
      ]),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-ISC-00053",
    title: "Availability: SLA downtime, service credits, MTBF and MTTR from an outage log",
    blueprint: "I-A-3",
    skill: "Analysis",
    reference: "/isc/information-systems/availability",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "sla",
        "Service Level Agreement Excerpt",
        p(
          "**Hosting agreement between Calderwood Pharmacy Group, Inc. and Brightmoor Cloud Hosting, LLC**\n**Schedule B, Section 4: Availability of RxCentral**",
        ),
        ul(
          "**4.1** Agreed service time is 24 hours a day, every day.",
          "**4.2** Brightmoor commits to availability of at least 99.9% of the agreed service time in each calendar month. Availability = (agreed service time - downtime) ÷ agreed service time.",
          "**4.3** Downtime is any period in which pharmacies cannot process prescriptions in RxCentral. Scheduled maintenance is excluded from downtime only if Brightmoor announced it at least 5 business days in advance, and only for the part of it performed between 1:00 a.m. and 5:00 a.m. Eastern time on a Sunday. Emergency maintenance is downtime.",
          "**4.4** If availability falls short of the commitment, Brightmoor credits Calderwood with a percentage of the monthly fee of $36,000: 10% if availability is below 99.9% but at least 99.5%; 25% if it is below 99.5% but at least 99.0%; 50% if it is below 99.0%.",
          "**4.5** Brightmoor targets a response time of 2 seconds or less for 95% of transactions. No credit applies to response time.",
        ),
      ),
      exhibit(
        "service-report",
        "Monthly Service Report",
        p("**Brightmoor Cloud Hosting, LLC**\n**Monthly service report: RxCentral, March, Year 2 (31 days). All times Eastern.**"),
        table(
          ["No.", "Date", "Start", "End", "Minutes", "Cause", "Brightmoor's classification", "Advance notice"],
          [
            ["1", "Sun., Mar. 3", "1:00 a.m.", "3:30 a.m.", "150", "Database version upgrade", "Scheduled maintenance", "8 business days"],
            ["2", "Sat., Mar. 9", "2:10 p.m.", "2:55 p.m.", "45", "Storage controller failure in the database server", "Failure", "None"],
            ["3", "Thu., Mar. 14", "10:00 p.m.", "11:40 p.m.", "100", "Security patch released by the database vendor that day", "Scheduled maintenance", "1 hour"],
            ["4", "Thu., Mar. 21", "9:05 a.m.", "9:41 a.m.", "36", "Failure of network switch B in Brightmoor's data center", "Failure", "None"],
            ["5", "Sun., Mar. 24", "1:00 a.m.", "6:20 a.m.", "320", "Operating system upgrade on all servers", "Scheduled maintenance", "6 business days"],
            ["6", "Thu., Mar. 28", "4:15 p.m.", "4:39 p.m.", "24", "Database server crash caused by a memory fault", "Failure", "None"],
          ],
          {
            widths: [45, 105, 85, 85, 75, null, 150, 115],
            align: ["left", "left", "left", "left", "right", "left", "left", "left"],
          },
        ),
        ul(
          "Downtime counted (failures only): 105 minutes",
          "Availability: 99.76%",
          "Service credit: 10% of the monthly fee, $3,600",
          "Transactions completed within 2 seconds: 96.8%",
        ),
      ),
      exhibit(
        "architecture",
        "Hosting Architecture and Proposals",
        p("**Brightmoor Cloud Hosting, LLC**\n**RxCentral hosting architecture, as of March 31, Year 2**"),
        ul(
          "**Load balancers:** two, in an active-passive pair. If the active unit fails, the passive unit takes over within seconds.",
          "**Application servers:** two, each able to carry the full load. The load balancer sends traffic only to servers that pass its health check.",
          "**Database server:** one, with its storage controller inside it. The database is backed up each night at 2:00 a.m. to object storage in another region; restoring it onto a new server takes about 6 hours.",
          "**Network:** two switches, A and B. Each application server is connected to both; the database server is connected to switch B only.",
          "**Power:** two utility feeds, a UPS, and a diesel generator.",
        ),
        p("**Improvements Brightmoor proposed in its cover letter to the March report**"),
        ol(
          "Keep a spare storage controller for the database server on site, so that a failed controller can be swapped in about 10 minutes instead of waiting for the manufacturer's courier.",
          "Replace both network switches with a model whose rated mean time between failures is twice that of the current switches.",
          "Back up the database every hour instead of every night.",
        ),
      ),
    ],
    body: [
      p(
        "Calderwood Pharmacy Group, Inc. operates 40 retail pharmacies. Its prescription system, RxCentral, is hosted by Brightmoor Cloud Hosting, LLC. You are an IT auditor in Calderwood's internal audit department, and the vendor management committee has asked you to evaluate Brightmoor's March, Year 2 service report before it accepts the service credit offered.",
      ),
      p(
        "**Part 1.** Using the exhibits, enter the amounts in column B for March, Year 2.",
      ),
      ul(
        "Enter an amount that is not a whole number to two decimal places, and a percentage without the percent sign (for example, 97.25).",
        "Treat as a failure each outage caused by a fault rather than by maintenance, whether scheduled or emergency.",
        "MTBF is the hours RxCentral was running during March (that is, not in any outage) divided by the number of failures. MTTR is the average length of a failure, in minutes.",
      ),
      grid("measures", [560, 255], [
        [head("Measure"), head("Amount")],
        [
          cell("Most downtime Brightmoor could have had in March without owing a credit of more than 10% (minutes)"),
          num(
            223.2,
            "March has 31 × 24 × 60 = 44,640 minutes of agreed service time. A credit above 10% starts below 99.5%, so the most downtime is 44,640 × (100% - 99.5%) = 223.20 minutes. The 99.9% commitment itself allows only 44,640 × 0.1% = 44.64 minutes.",
            decimals(2),
          ),
        ],
        [
          cell("Downtime in March under the SLA (minutes)"),
          num(
            285,
            "Outage 1 is excluded (announced 8 business days ahead, Sunday 1:00 to 3:30 a.m.). Outage 3 counts in full: it was emergency work with 1 hour's notice on a Thursday night, 100 minutes. Outage 5 counts from 5:00 to 6:20 a.m., 80 minutes. The failures count: 45 + 36 + 24 = 105. Total 105 + 100 + 80 = 285 minutes.",
          ),
        ],
        [
          cell("Availability for March under the SLA (%)"),
          num(
            99.36,
            "(44,640 - 285) ÷ 44,640 = 44,355 ÷ 44,640 = 99.36%. Brightmoor's 99.76% counts only the 105 minutes of failures.",
            decimals(2),
          ),
        ],
        [
          cell("Service credit Brightmoor owes for March ($)"),
          num(
            9000,
            "99.36% is below 99.5% but at least 99.0%, so the credit is 25% of the monthly fee: $36,000 × 25% = $9,000, not the $3,600 (10%) Brightmoor offered. Counting all of outage 5 would give 525 minutes and 98.82%, which overstates the credit at 50%.",
          ),
        ],
        [
          cell("Mean time to repair (minutes)"),
          num(
            35,
            "The failures are outages 2, 4, and 6: (45 + 36 + 24) ÷ 3 = 105 ÷ 3 = 35 minutes. The maintenance outages are not failures and do not enter MTTR.",
          ),
        ],
        [
          cell("Mean time between failures (hours)"),
          num(
            244.25,
            "All outages together lasted 150 + 45 + 100 + 36 + 320 + 24 = 675 minutes, or 11.25 hours. Running time is 744 - 11.25 = 732.75 hours, and 732.75 ÷ 3 failures = 244.25 hours.",
            decimals(2),
          ),
        ],
      ]),
      p(
        "**Part 2.** The *Monthly Service Report* excludes outages 1, 3, and 5 from downtime as scheduled maintenance. Select in column B whether each exclusion is consistent with the SLA. " +
          ANY_TIMES,
      ),
      grid("exclusions", [400, 415], [
        [head("Exclusion in Brightmoor's report"), head("Evaluation")],
        [
          cell("Outage 1: Sunday, March 3, 1:00 to 3:30 a.m. (150 minutes)"),
          exclusion(
            "Consistent with the SLA",
            "The upgrade was announced 8 business days ahead, more than the 5 required, and ran wholly inside the Sunday 1:00 to 5:00 a.m. window, so all 150 minutes are excluded.",
          ),
        ],
        [
          cell("Outage 3: Thursday, March 14, 10:00 to 11:40 p.m. (100 minutes)"),
          exclusion(
            "Not consistent: none of the outage may be excluded",
            "Patching a flaw the vendor disclosed that day was emergency maintenance, which section 4.3 counts as downtime; it was also announced only 1 hour ahead and fell on a Thursday night. Calling it scheduled does not make it so.",
          ),
        ],
        [
          cell("Outage 5: Sunday, March 24, 1:00 to 6:20 a.m. (320 minutes)"),
          exclusion(
            "Not consistent: only part of the outage may be excluded",
            "The notice (6 business days) qualifies, but only the part performed between 1:00 and 5:00 a.m. is excluded: 240 minutes. The 80 minutes from 5:00 to 6:20 a.m. are downtime.",
          ),
        ],
      ]),
      p(
        "**Part 3.** Using the *Hosting Architecture and Proposals* exhibit, answer the questions below.",
      ),
      grid("design", [430, 385], [
        [head("Question"), head("Answer")],
        [
          cell("Which component is a single point of failure that caused outages 2 and 6?"),
          pick(
            ["The load balancers", "The application servers", "The database server", "The power supply"],
            "The database server",
            "Outages 2 and 6 were a storage controller failure and a crash, both in the one database server, and with no second database server the whole system stopped. The load balancers, application servers, and power each have a second unit or source that takes over.",
          ),
        ],
        [
          cell("Proposal 1: keep a spare storage controller on site"),
          improvement(
            "Lowers the MTTR",
            "Spare parts on hand shorten each repair, which lowers the MTTR. The controller would fail just as often, so the MTBF does not change.",
          ),
        ],
        [
          cell("Proposal 2: replace the switches with a more reliable model"),
          improvement(
            "Raises the MTBF",
            "More reliable hardware fails less often, which raises the MTBF. A switch that does fail would take as long to replace as before.",
          ),
        ],
        [
          cell("Proposal 3: back up the database every hour"),
          improvement(
            "Neither: it limits data loss, not downtime",
            "More frequent backups shrink the data that could be lost (the recovery point), but they neither prevent failures nor make a restore faster, so availability is unchanged.",
          ),
        ],
      ]),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-ISC-00054",
    title: "Data governance: owner, steward and custodian roles, master data, the data dictionary and data quality",
    blueprint: "I-B",
    skill: "Application",
    reference: "/isc/data-management/data-management",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "council",
        "Data Governance Council Decisions",
        fields(
          ["To:", "Members of the data governance council; internal audit"],
          ["From:", "Grace Whitfield, Chief Financial Officer, Fenwick Hollow Foods, Inc."],
          ["Date:", "April 10, Year 2"],
          ["Subject:", "Decisions of the April 9 meeting: vendor master data"],
        ),
        ol(
          "**Data owner.** The controller, Dana Okafor, is the data owner of vendor master data. She is accountable for it, approves who may create or change vendor records, and decides how long records of inactive vendors are kept.",
          "**Data steward.** The accounts payable operations lead, Ruth Calloway, is the data steward of vendor master data. She will have display-only access to the vendor master.",
          "**Data custodian.** IT's database team is the data custodian. It operates the ERP database and its backups and carries out access changes once the data owner has approved them.",
          "**One source of vendor data.** From July 1, Year 2, vendors are created and changed only in the ERP vendor master. The procurement system and the payment platform receive vendor records from the ERP each night and may not create or change vendors. There are no exceptions.",
          "**Bank accounts.** A change to a vendor's bank account takes effect only after a second AP specialist confirms it with the vendor by calling a phone number already on file, never one given in the request, and approves it in the ERP.",
          "**Monitoring.** Each week, the data steward reviews a report of every vendor master change, generated by the ERP from its change log, and follows up any change without an approved request.",
        ),
        p("Jonah Pike will draft the standard. Please ask internal audit to review it before our May meeting. Grace"),
      ),
      exhibit(
        "it-email",
        "Email from Database Team Lead",
        fields(
          ["From:", "Theo Marchetti, Database Team Lead"],
          ["To:", "Internal audit"],
          ["Sent:", "April 24, Year 2"],
          ["Subject:", "Current state of vendor data"],
        ),
        ul(
          "Our data dictionary for the ERP is a spreadsheet that my team updates by hand. Today it lists only each field's name, data type, and length.",
          "Buyers can still create vendors in the procurement system. About 30 a month are created there, and we copy them into the ERP at month-end.",
          "The ERP database is backed up every night, and the backups are kept for 35 days.",
          "The ERP vendor master has 4,180 active vendor records and 9,600 inactive ones.",
        ),
        p("Theo"),
      ),
      exhibit(
        "profiling",
        "Vendor Master Profiling Results",
        p("**Fenwick Hollow Foods, Inc.**\n**Profiling of active vendor records, prepared by the data steward, May 3, Year 2**"),
        table(
          ["No.", "Finding"],
          [
            ["1", "312 of the 4,180 active vendor records have no tax ID, a field the new standard will make required."],
            ["2", "57 vendors are recorded twice, under two vendor numbers with the same tax ID and remit-to address."],
            ["3", "41 remit-to ZIP codes contain letters, such as 6O4O1 keyed with the letter O for zero."],
            ["4", "84 vendors are marked inactive in the ERP but active in the procurement system."],
            ["5", "For 6 of 40 vendors called to confirm their bank details, the account number on file passes every format rule but differs from the number on the vendor's signed bank letter."],
          ],
          { widths: [50, null] },
        ),
      ),
    ],
    body: [
      p(
        "Fenwick Hollow Foods, Inc. makes packaged soups and sauces and buys from about 4,000 active vendors. Its data governance council is adopting a standard for vendor master data. You are on Fenwick Hollow's internal audit team, and the council has asked you to review the draft standard prepared by Jonah Pike, an ERP business analyst, against its decisions and sound data governance practice.",
      ),
      p("**Part 1.** Review the draft standard below. " + DRS),
      review(
        "standard",
        rp("**Vendor Master Data Standard** (draft)"),
        rfields(
          ["Prepared by:", "Jonah Pike, ERP Business Analyst"],
          ["Date:", "May 6, Year 2"],
          ["Effective:", "July 1, Year 2"],
        ),
        rp("**1. Roles**"),
        rp(
          "1.1 ",
          segment(
            "owner",
            "The controller is the data owner of vendor master data. She approves who may create or change vendor records and decides how long records of inactive vendors are kept.",
            [
              "The database team is the data owner of vendor master data, because it runs the database in which the records are kept.",
              "The data steward is the data owner of vendor master data and approves who may create or change vendor records.",
            ],
            "original",
            "The data owner is the business manager accountable for a data set, who approves access to it and how long it is kept; the council named the controller. Running the database makes IT the custodian, not the owner.",
          ),
        ),
        rp(
          "1.2 ",
          segment(
            "steward",
            "The data steward approves requests for access to the vendor master and decides which users may create vendors.",
            [
              "The data steward maintains the definitions of the vendor fields and the data quality rules, reviews the data quality reports, and works with users to correct errors.",
              "The data steward runs the ERP database, takes its backups, and makes the access changes the controller approves.",
              "The data steward creates and changes vendor records on request and reviews each change in the weekly change report, so that one person enters and checks all vendor data.",
            ],
            "The data steward maintains the definitions of the vendor fields and the data quality rules, reviews the data quality reports, and works with users to correct errors.",
            "A steward looks after definitions and data quality day to day; approving access is the owner's decision. Running the database is the custodian's work. The steward has display-only access, so she cannot enter vendor records, and reviewing her own changes would be no check.",
          ),
        ),
        rp(
          "1.3 ",
          segment(
            "custodian",
            "The database team, as data custodian, decides which users need access to the vendor master, based on the help desk requests it receives, and grants that access.",
            [
              "The database team, as data custodian, runs the ERP database, takes its backups, and makes access changes only after the controller approves them.",
              "The database team, as data custodian, approves changes to vendors' bank accounts before they take effect.",
              "The database team, as data custodian, maintains the definitions of the vendor fields and the data quality rules.",
            ],
            "The database team, as data custodian, runs the ERP database, takes its backups, and makes access changes only after the controller approves them.",
            "A custodian runs the technology and carries out the owner's decisions; it does not decide who gets access. Bank account changes are approved by a second AP specialist, and field definitions belong to the steward.",
          ),
        ),
        rp("**2. One source of vendor data**"),
        rp(
          "2.1 ",
          segment(
            "single-source",
            "Vendors are created and changed only in the ERP vendor master. The procurement system and the payment platform receive vendor records from the ERP each night and cannot create or change vendors.",
            [
              "Vendors may be created in whichever system needs them first, and the nightly feed copies each new vendor to the other two systems.",
              "Each system keeps its own vendor list, and the data steward reconciles the three lists at year-end.",
            ],
            "original",
            "Master data management keeps one authoritative record of each vendor and feeds the other systems from it, as the council decided. Letting any system create vendors, or reconciling separate lists once a year, is how duplicates and conflicting records arise.",
          ),
          " ",
          segment(
            "workaround",
            "When the ERP is unavailable, buyers may set up a vendor in the procurement system, and the data steward will add it to the ERP within five business days.",
            [
              "When the ERP is unavailable, buyers may set up a vendor in the procurement system if the controller approves by email.",
              "When the ERP is unavailable, AP specialists may set up a vendor directly in the payment platform.",
            ],
            "delete",
            "The council allowed no exceptions to the single source. Each version would let another system create vendors, which is the current practice that the database team lead's email says sends about 30 vendors a month around the ERP. The sentence is removed, not reworded.",
          ),
        ),
        rp("**3. Changes to vendor records**"),
        rp(
          "3.1 ",
          segment(
            "bank-changes",
            "A change to a vendor's bank account takes effect as soon as an AP specialist enters it, and the data steward reviews bank account changes at year-end.",
            [
              "A change to a vendor's bank account takes effect only after a second AP specialist confirms it with the vendor by calling a phone number already on file and approves it in the ERP.",
              "A change to a vendor's bank account takes effect only after the AP specialist who entered it confirms it with the vendor by calling the phone number given in the change request and approves it in the ERP.",
              "A change to a vendor's bank account takes effect as soon as the vendor sends the request on its letterhead.",
            ],
            "A change to a vendor's bank account takes effect only after a second AP specialist confirms it with the vendor by calling a phone number already on file and approves it in the ERP.",
            "The council required confirmation by a second person, using a number already on file. The person who entered a change cannot be the one who confirms it, a number given in the request may belong to whoever sent a fraudulent request, letterhead is easily forged, and a year-end review comes long after a payment has been redirected.",
          ),
        ),
        rp("**4. Data dictionary**"),
        rp(
          "4.1 ",
          segment(
            "dictionary",
            "The data dictionary records, for each vendor field, its business definition, data type and length, allowed values, whether it is required, its source, and its owner.",
            [
              "The data dictionary records each vendor's name, address, tax ID, and bank account number.",
              "The data dictionary records each field's name, data type, and length, which together show what the field means.",
            ],
            "original",
            "A data dictionary holds metadata, data about the data: meaning, type and size, allowed values, whether a field is required, source, and owner. A vendor's name and bank account are the data itself, and a name, type, and length do not record the business meaning.",
          ),
        ),
        rp(
          "4.2 ",
          segment(
            "dictionary-upkeep",
            "Because the data dictionary is generated from the database's system catalog, it updates itself whenever a vendor field is added or changed, and no further step is needed.",
            [
              "Because the data dictionary is a spreadsheet maintained by hand, updating it is a required step of every change request that adds or changes a vendor field.",
              "Because the data dictionary is a spreadsheet maintained by hand, the database team will replace it each year with a fresh list of field names.",
              "Because the data dictionary is a spreadsheet maintained by hand, it will be updated only when an auditor asks for it.",
            ],
            "Because the data dictionary is a spreadsheet maintained by hand, updating it is a required step of every change request that adds or changes a vendor field.",
            "The database team lead says the dictionary is a spreadsheet kept by hand, a passive dictionary that drifts from the schema unless updating it is part of change management. Only a dictionary built on the system catalog (an active one) updates itself, and a yearly list of field names would leave out definitions, owners, and allowed values.",
          ),
        ),
        rp("**5. Data quality**"),
        rp(
          "5.1 The data steward will measure completeness, validity, and uniqueness of the vendor master each month and report the results to the council. ",
          segment(
            "accuracy-claim",
            "Because the ERP will require every field the dictionary marks as required and will reject values in the wrong format, vendor data will be accurate once this standard takes effect.",
            [
              "Because the ERP will require every field the dictionary marks as required and will reject values in the wrong format, vendor data will be accurate and consistent across the three systems once this standard takes effect.",
              "Because the ERP will require every field the dictionary marks as required and will reject values in the wrong format, the data steward will no longer need to measure data quality.",
            ],
            "delete",
            "Required fields and format checks make data complete and valid, not accurate: a value can pass every rule and still be wrong, as profiling finding 5 shows for 6 bank accounts. Both alternatives repeat or enlarge the claim, so the sentence is removed.",
          ),
        ),
      ),
      p(
        "**Part 2.** For each finding in the *Vendor Master Profiling Results* exhibit, select in column B the data quality dimension that the finding shows has failed. " +
          ANY_TIMES,
      ),
      grid("dimensions", [560, 255], [
        [head("Finding"), head("Dimension")],
        [
          cell("1. 312 active vendor records with no tax ID"),
          dimension(
            "Completeness",
            "Completeness asks whether all required records and values are present. A required field left blank is a completeness failure, whatever the quality of the values that are filled in.",
          ),
        ],
        [
          cell("2. 57 vendors recorded twice under two vendor numbers"),
          dimension(
            "Uniqueness",
            "Uniqueness asks whether each real-world item is recorded only once. The same tax ID and remit-to address under two vendor numbers is one vendor recorded twice.",
          ),
        ],
        [
          cell("3. 41 ZIP codes containing letters"),
          dimension(
            "Validity",
            "Validity asks whether a value fits its required format, type, and range. A U.S. ZIP code is five digits, so a value with letters fails the format whether or not anyone could tell what was meant.",
          ),
        ],
        [
          cell("4. 84 vendors inactive in the ERP but active in procurement"),
          dimension(
            "Consistency",
            "Consistency asks whether the same data agrees across systems. The status differs between the ERP and the procurement system, and someone must find out which is right; either system on its own could look accurate.",
          ),
        ],
        [
          cell("5. 6 bank account numbers that pass every format rule but differ from the vendors' bank letters"),
          dimension(
            "Accuracy",
            "Accuracy asks whether the value matches the real world, here the vendor's signed bank letter. The numbers are valid, since they pass every format rule, but they are wrong, which is why format checks alone cannot ensure accuracy.",
          ),
        ],
      ]),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-ISC-00055",
    title: "Firewall rule review: testing a rule base against the network security standard",
    blueprint: "II-B-2",
    skill: "Application",
    reference: "/isc/security/mitigation",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "standard",
        "Network Security Standard",
        p("**Harlow Brook Medical Billing, LLC**\n**Network security standard, Section 3: perimeter firewall rules (excerpt)**"),
        ul(
          "**3.1 Rule order.** The firewall evaluates rules from the top down and applies the first rule that matches a packet; it does not consider later rules for that packet. Rules must be ordered so that each rule can take effect. A rule whose traffic is all matched by an earlier rule must be moved or removed.",
          "**3.2 Default deny.** The last rule must deny all traffic: source Any, destination Any, service Any, action Deny.",
          "**3.3 Specific rules.** No other rule may use Any as its source, destination, or service.",
          "**3.4 Internet traffic.** A rule whose source is the Internet object may permit only TCP 443 to WEB-01 and TCP 22 (SFTP) to SFTP-01.",
          "**3.5 Administrative access.** A rule that names SSH (TCP 22) or RDP (TCP 3389) as its service and whose destination is in the server subnet must have JUMP-01 as its only source.",
          "**3.6 Cleartext protocols.** No rule may name Telnet (TCP 23) or FTP (TCP 20 and 21) as its service. Both send passwords in cleartext.",
          "**3.7 DMZ to internal.** A host in the DMZ may reach an internal host only through a rule that names both hosts and a single port.",
          "**3.8 Logging.** Every rule must log the traffic it matches.",
        ),
      ),
      exhibit(
        "objects",
        "Network Objects",
        p("**Harlow Brook Medical Billing, LLC**\n**Firewall network objects, as of September 30, Year 2**"),
        table(
          ["Object", "Address", "What it is"],
          [
            ["Internet", "Any address outside Harlow Brook's networks", "Built-in object"],
            ["ThreatList", "Addresses on a threat intelligence feed, updated hourly", "All are internet addresses outside Harlow Brook's networks"],
            ["WEB-01", "10.20.1.10", "Web server for the practices' billing portal, in the DMZ"],
            ["SFTP-01", "10.20.1.20", "File transfer server that receives practices' claim files, in the DMZ"],
            ["Server subnet", "10.30.5.0/24", "Internal servers, including DB-01 and APP-02"],
            ["DB-01", "10.30.5.15", "Claims database server"],
            ["APP-02", "10.30.5.40", "Claims editing application server, supported by Medicode Partners"],
            ["IT staff VLAN", "10.30.20.0/24", "Workstations of the 9 IT staff"],
            ["Network devices", "10.30.1.0/24", "Internal switches and routers"],
            ["JUMP-01", "10.99.0.5", "Jump host in the management subnet; sign-in requires MFA"],
            ["VENDOR-SUP", "10.40.8.25", "Medicode Partners' support server, reached through a site-to-site VPN"],
          ],
          { widths: [150, 260, null] },
        ),
      ),
      exhibit(
        "rule-base",
        "Firewall Rule Base",
        p("**Perimeter firewall: rule base export, September 30, Year 2**"),
        table(
          ["Rule", "Name", "Source", "Destination", "Service", "Action", "Log", "Hits, last 90 days"],
          [
            ["1", "Portal HTTPS", "Internet", "WEB-01", "TCP 443", "Permit", "On", "2,418,330"],
            ["2", "Practice file transfers", "Internet", "SFTP-01", "TCP 22", "Permit", "On", "61,204"],
            ["3", "Portal to claims database", "WEB-01", "DB-01", "TCP 1433", "Permit", "Off", "1,907,115"],
            ["4", "Administration from jump host", "JUMP-01", "Server subnet", "TCP 22, TCP 3389", "Permit", "On", "3,882"],
            ["5", "IT staff remote desktop", "IT staff VLAN", "Server subnet", "TCP 3389", "Permit", "On", "1,140"],
            ["6", "Clearinghouse database link", "Internet", "DB-01", "TCP 1433", "Permit", "On", "12,650"],
            ["7", "Switch management", "JUMP-01", "Network devices", "TCP 23", "Permit", "On", "215"],
            ["8", "Medicode support", "VENDOR-SUP", "APP-02", "Any", "Permit", "On", "9,377"],
            ["9", "Block threat list", "ThreatList", "WEB-01", "TCP 443", "Deny", "On", "0"],
            ["10", "Cleanup", "Any", "Any", "Any", "Permit", "On", "48,551"],
          ],
          {
            widths: [55, 190, 115, 125, 125, 75, 55, null],
            align: ["right", "left", "left", "left", "left", "left", "left", "right"],
          },
        ),
        p(
          "Note from the network engineer: rule 10 was changed from Deny to Permit on August 2, Year 2, while troubleshooting a connection problem (ticket NET-2291), and has not been changed back.",
        ),
      ),
    ],
    body: [
      p(
        "Harlow Brook Medical Billing, LLC prepares and submits insurance claims for about 300 physician practices. You are an IT auditor in Harlow Brook's internal audit department, performing the semiannual review of the perimeter firewall's rule base against the network security standard.",
      ),
      p(
        "**Part 1.** Using the exhibits, select in column B whether each rule in the *Firewall Rule Base* complies with the *Network Security Standard* or, if not, why. No rule fails more than one requirement. " +
          ANY_TIMES,
      ),
      grid("rules", [300, 515], [
        [head("Rule"), head("Evaluation")],
        [
          cell("Rule 1: Portal HTTPS"),
          ruleFinding(
            "Complies with the standard",
            "Requirement 3.4 allows the Internet object to reach WEB-01 on TCP 443, and the rule logs. Using the Internet object is not using Any.",
          ),
        ],
        [
          cell("Rule 2: Practice file transfers"),
          ruleFinding(
            "Complies with the standard",
            "Requirement 3.4 allows TCP 22 (SFTP) from the internet to SFTP-01. Requirement 3.5 does not apply, because SFTP-01 is in the DMZ, not the server subnet.",
          ),
        ],
        [
          cell("Rule 3: Portal to claims database"),
          ruleFinding(
            "Logging is turned off",
            "A DMZ host reaching an internal host through a rule naming both hosts and one port meets requirement 3.7, but the rule's log setting is Off, against 3.8. Over 1.9 million connections to the claims database left no record.",
          ),
        ],
        [
          cell("Rule 4: Administration from jump host"),
          ruleFinding(
            "Complies with the standard",
            "SSH and RDP to the server subnet come only from JUMP-01, which requirement 3.5 requires, and the rule logs.",
          ),
        ],
        [
          cell("Rule 5: IT staff remote desktop"),
          ruleFinding(
            "Allows administrative access from a source other than the jump host",
            "RDP to the server subnet must come only from JUMP-01 (3.5). The rule lets every workstation on the IT staff VLAN connect directly, bypassing the jump host and its MFA.",
          ),
        ],
        [
          cell("Rule 6: Clearinghouse database link"),
          ruleFinding(
            "Admits internet traffic the standard does not allow",
            "Requirement 3.4 lets internet traffic reach only WEB-01 and SFTP-01. This rule opens the internal claims database to anyone on the internet on TCP 1433. It does not use Any, so 3.3 is not the issue.",
          ),
        ],
        [
          cell("Rule 7: Switch management"),
          ruleFinding(
            "Permits a cleartext protocol",
            "TCP 23 is Telnet, which 3.6 prohibits because it sends passwords in cleartext. Coming from JUMP-01 does not cure it, and 3.5 does not apply because the network devices are not in the server subnet.",
          ),
        ],
        [
          cell("Rule 8: Medicode support"),
          ruleFinding(
            "Uses Any where the standard does not allow it",
            "The source and destination are specific, but the service is Any, which 3.3 prohibits for every rule but the last. Requirements 3.5 and 3.6 cover rules that name SSH or RDP, or Telnet or FTP, as their service; this rule names no service at all. Least privilege calls for the ports Medicode's support actually needs.",
          ),
        ],
        [
          cell("Rule 9: Block threat list"),
          ruleFinding(
            "Never takes effect, because an earlier rule matches its traffic first",
            "Every ThreatList address is an internet address, so a packet from one to WEB-01 on TCP 443 matches rule 1 and is permitted before rule 9 is reached; its 0 hits confirm it. Under 3.1 it must be moved above rule 1.",
          ),
        ],
        [
          cell("Rule 10: Cleanup"),
          ruleFinding(
            "Ends the rule base without denying all other traffic",
            "Requirement 3.2 requires the last rule to deny everything not permitted above it. Rule 10 permits all of it, so whatever no earlier rule matched is let through. The last rule is the one rule allowed to use Any.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Using the rule base as it stands, select in column B what the firewall does with each packet in column A. " + ANY_TIMES,
      ),
      grid("traces", [500, 315], [
        [head("Packet"), head("Result")],
        [
          cell("From 203.0.113.77, an address on the threat list, to WEB-01 on TCP 443"),
          trace(
            "Permitted by rule 1",
            "Rules are applied top down, and rule 1 (Internet to WEB-01 on TCP 443) is the first to match, because the threat list address is an internet address. Rule 9, which was meant to block it, is never reached.",
          ),
        ],
        [
          cell("From 198.51.100.23, an internet address not on the threat list, to APP-02 on TCP 3389"),
          trace(
            "Permitted by rule 10",
            "No rule from 1 to 9 matches: rule 8 covers any service to APP-02 but only from VENDOR-SUP, and rule 6 covers only DB-01 on TCP 1433. The packet reaches rule 10, which permits everything, so remote desktop to an internal server is open to the internet.",
          ),
        ],
      ]),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-ISC-00056",
    title: "Segregation of duties in ERP roles: conflict matrix, role design and compensating controls",
    blueprint: "II-B-2",
    skill: "Application",
    reference: "/isc/security/mitigation",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "conflict-matrix",
        "Segregation of Duties Rule Set",
        p("**Brackenridge Building Products, Inc.**\n**ERP segregation of duties rule set, approved by the audit committee, January, Year 2**"),
        table(
          ["Rule", "Function A", "Function B", "Risk"],
          [
            ["C1", "Maintain vendor master", "Enter AP invoices", "A fictitious vendor is set up and paid for invoices the same person enters."],
            ["C2", "Enter AP invoices", "Release payments", "A person enters an unsupported invoice and releases the payment."],
            ["C3", "Create purchase orders", "Record goods receipts", "A person orders goods and records their receipt, hiding goods that never arrived or were diverted."],
            ["C4", "Post cash receipts", "Issue credit memos", "A person keeps a customer's payment and hides the theft with a credit memo."],
            ["C5", "Post journal entries", "Approve journal entries", "A person posts and approves an entry that no one else reviews."],
            ["C6", "Maintain user access", "Any function that creates, changes, approves, or posts transactions or master data", "A person grants himself or herself any access and then uses it."],
          ],
          { widths: [60, 190, 230, null] },
        ),
        p(
          "A user has a conflict when the roles assigned to the user, alone or together, contain both functions of a rule. Display functions conflict with nothing.",
        ),
      ),
      exhibit(
        "roles",
        "Role Catalog and User Assignments",
        p("**ERP role catalog**"),
        table(
          ["Role", "Functions"],
          [
            ["AP_CLERK", "Enter AP invoices; display vendors"],
            ["AP_SUPERVISOR", "Approve AP invoices; display vendors"],
            ["VENDOR_ADMIN", "Maintain vendor master"],
            ["TREASURY", "Release payments; prepare bank reconciliations"],
            ["BUYER", "Create purchase orders; record goods receipts"],
            ["AR_CLERK", "Post cash receipts; display customers"],
            ["CREDIT_MGR", "Issue credit memos; change credit limits"],
            ["GL_ACCOUNTANT", "Post journal entries"],
            ["GL_APPROVER", "Approve journal entries"],
            ["SECURITY_ADMIN", "Maintain user access"],
            ["DISPLAY_ALL", "Display all modules"],
            ["FIREFIGHTER", "All functions"],
          ],
          { widths: [200, null] },
        ),
        p("**User assignments, as of June 30, Year 2**"),
        table(
          ["User", "Job", "Roles", "Note"],
          [
            ["nkeane", "Accounts payable clerk", "AP_CLERK; VENDOR_ADMIN", "VENDOR_ADMIN added in March, when the vendor coordinator left"],
            ["opratt", "Buyer, Plant 2", "BUYER", ""],
            ["lruiz", "Treasury analyst", "TREASURY; DISPLAY_ALL", ""],
            ["mbell", "Accounts receivable clerk", "AR_CLERK; CREDIT_MGR", "CREDIT_MGR added while the credit manager is on leave, since April"],
            ["pnand", "Senior accountant", "GL_ACCOUNTANT; GL_APPROVER", "The only accountant at the Plant 2 office"],
            ["evoss", "IT support analyst", "SECURITY_ADMIN; AP_CLERK", "AP_CLERK added in May to help clear a month-end backlog"],
            ["FF01", "Emergency ID", "FIREFIGHTER", "Password kept in the vault; each checkout is logged under the person's own ID"],
          ],
          { widths: [90, 190, 230, null] },
        ),
      ),
      exhibit(
        "controller-email",
        "Email from Controller",
        fields(
          ["From:", "Imogen Hale, Controller, Brackenridge Building Products, Inc."],
          ["To:", "Internal audit"],
          ["Sent:", "July 8, Year 2"],
          ["Subject:", "Conflicts we will live with for now"],
        ),
        p(
          "We cannot remove every conflict before the new hires start in October. Until then, these are the controls we are relying on:",
        ),
        ol(
          "**nkeane:** Each week, the assistant controller, who has no AP, purchasing, or vendor roles, reviews an ERP report of every vendor added or changed, agrees each new vendor to an approved setup request, and calls each vendor whose bank account changed, using the phone number on file before the change.",
          "**opratt:** Each quarter, the Plant 2 controller compares the plant's total purchases with its budget and investigates any variance over 10%.",
          "**mbell:** Each week, Marcus prints a list of the credit memos he issued, and I initial it.",
          "**pnand:** At each month-end, Priya reviews the journal entries she posted against their support and signs the journal register.",
          "**evoss:** Elena's account now requires a 16-character password and multi-factor authentication.",
          "**FF01:** Only IT staff may check out FF01. Within two business days after each use, I review the vault checkout log and the ERP's log of every action taken under FF01, and match each session to an approved emergency ticket.",
        ),
        p("Imogen"),
      ),
    ],
    body: [
      p(
        "Brackenridge Building Products, Inc. manufactures windows and doors at two plants and records its transactions in an ERP system with role-based access. You are on Brackenridge's internal audit team, performing the semiannual segregation of duties review as of June 30, Year 2.",
      ),
      p(
        "**Part 1.** Using the *Segregation of Duties Rule Set* and the *Role Catalog and User Assignments* exhibits, select in column B the conflict, if any, that each user in column A has. No user in column A has more than one conflict. " +
          ANY_TIMES,
      ),
      grid("users", [380, 435], [
        [head("User"), head("Conflict")],
        [
          cell("nkeane, accounts payable clerk"),
          conflict(
            "C1: vendor master and AP invoices",
            "AP_CLERK enters invoices and VENDOR_ADMIN maintains vendors, so nkeane could set up a fictitious vendor and enter its invoices. The conflict comes from combining two roles.",
          ),
        ],
        [
          cell("opratt, buyer"),
          conflict(
            "C3: purchase orders and goods receipts",
            "The BUYER role on its own contains both creating purchase orders and recording goods receipts, so one buyer can order goods and also confirm that they arrived.",
          ),
        ],
        [
          cell("lruiz, treasury analyst"),
          conflict(
            "No conflict",
            "TREASURY releases payments, but lruiz cannot enter AP invoices, so rule C2 is not triggered. DISPLAY_ALL only displays, and display functions conflict with nothing.",
          ),
        ],
        [
          cell("mbell, accounts receivable clerk"),
          conflict(
            "C4: cash receipts and credit memos",
            "AR_CLERK posts cash receipts and CREDIT_MGR issues credit memos, so Marcus could keep a payment and cover it with a credit memo. Covering for someone on leave does not remove the conflict.",
          ),
        ],
        [
          cell("pnand, senior accountant"),
          conflict(
            "C5: posting and approving journal entries",
            "GL_ACCOUNTANT posts entries and GL_APPROVER approves them, so pnand can post an entry and approve it with no independent review.",
          ),
        ],
        [
          cell("evoss, IT support analyst"),
          conflict(
            "C6: user access and business functions",
            "SECURITY_ADMIN maintains user access, and AP_CLERK enters invoices, a business function. A user who can grant access and also transact could give their own account any further access, so C6 applies; C1 and C2 need vendor maintenance or payment release, which evoss lacks.",
          ),
        ],
      ]),
      p("**Part 2.** Answer the question below about the role catalog."),
      grid("role-design", [430, 385], [
        [head("Question"), head("Answer")],
        [
          cell(
            "Of the conflicts held by the users in Part 1, which comes from the design of a single role, so that it must be fixed by changing the role rather than by removing a role from the user?",
          ),
          pick(
            [
              "C1: vendor master and AP invoices",
              "C3: purchase orders and goods receipts",
              "C4: cash receipts and credit memos",
              "C5: posting and approving journal entries",
              "C6: user access and business functions",
            ],
            "C3: purchase orders and goods receipts",
            "opratt holds only BUYER, and that one role contains both functions of rule C3. Every buyer assigned it inherits the conflict, so the role must be split, with goods receipts moved to a receiving role. The other users' conflicts arise from holding two roles. FIREFIGHTER also holds every function, but it is the emergency role, which no user in Part 1 holds.",
          ),
        ],
      ]),
      p(
        "**Part 3.** For each control in the *Email from Controller*, select in column B whether it compensates for the conflict or why it does not. A compensating control must address the same risk, be performed by someone independent of the conflict, and be precise and frequent enough to catch the problem. " +
          ANY_TIMES,
      ),
      grid("compensating", [300, 515], [
        [head("Control"), head("Evaluation")],
        [
          cell("1. nkeane: weekly review of vendor master changes"),
          compensate(
            "Compensates for the conflict",
            "The assistant controller is outside AP and purchasing, works from a system report of every vendor added or changed rather than a list nkeane prepares, agrees new vendors to approved requests, and confirms bank changes at numbers on file before the change. A fictitious vendor or a redirected payment would surface within a week.",
          ),
        ],
        [
          cell("2. opratt: quarterly comparison of purchases with budget"),
          compensate(
            "Does not compensate: not precise or frequent enough to catch the problem",
            "Goods ordered and falsely received would disappear inside a plant's quarterly total unless they pushed it more than 10% over budget. The review is independent but far too coarse and too infrequent.",
          ),
        ],
        [
          cell("3. mbell: controller initials Marcus's list of credit memos"),
          compensate(
            "Does not compensate: relies on a list prepared by the person who holds the conflict",
            "A credit memo that hides a stolen payment is exactly the one Marcus would leave off his list. The controller is independent, but the review should start from a system report of every credit memo.",
          ),
        ],
        [
          cell("4. pnand: Priya reviews her own entries"),
          compensate(
            "Does not compensate: performed by the person who holds the conflict",
            "A review by the person who posted and approved the entries adds no independent check; no one flags an entry they meant to hide.",
          ),
        ],
        [
          cell("5. evoss: longer password and MFA"),
          compensate(
            "Does not compensate: addresses a different risk",
            "Stronger authentication keeps others from using Elena's account. It does nothing about what the account's own user can do: grant further access and enter invoices.",
          ),
        ],
        [
          cell("6. FF01: review of each emergency session"),
          compensate(
            "Compensates for the conflict",
            "The emergency ID holds every function, so every use is reviewed: the controller, who cannot check out the ID, matches each logged session to an approved ticket within two business days, working from the vault and ERP logs rather than the user's own account.",
          ),
        ],
      ]),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-ISC-00057",
    title: "Penetration testing: test types, rules of engagement and vulnerability scanning",
    blueprint: "II-B-3",
    skill: "Application",
    reference: "/isc/security/security-testing",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "policy",
        "Security Testing Policy",
        p("**Ardmore Telehealth, Inc.**\n**Information security policy, Section 9: security testing (excerpt)**"),
        ul(
          "**9.1** At least once a year, an independent, qualified firm performs external and internal penetration tests of the systems in the scope of Ardmore's SOC 2 examination. No one who builds or operates those systems may take part as a tester.",
          "**9.2** The chief information security officer (CISO) authorizes each penetration test in writing before testing begins.",
          "**9.3** Critical and high findings are fixed within 15 and 30 days, and the testing firm retests each one.",
          "**9.4** Credentialed vulnerability scans of all servers and workstations run every week, whether or not a penetration test is under way.",
        ),
      ),
      exhibit(
        "ciso-email",
        "Email from CISO",
        fields(
          ["From:", "Helena Varga, Chief Information Security Officer, Ardmore Telehealth, Inc."],
          ["To:", "Raj Malhotra, IT Manager"],
          ["Sent:", "March 12, Year 2"],
          ["Subject:", "Decisions for this year's penetration test"],
        ),
        p("Raj, here is what I need the rules of engagement with Cobalt Ridge Security to reflect:"),
        ul(
          "**Scope.** Our public address block, 203.0.113.0/28, and our internal network, 10.50.0.0/16. Together they include the patient portal and the electronic health record (EHR) database.",
          "**Nimbara Cloud.** The portal runs on our own virtual servers at Nimbara. Nimbara's testing policy lets customers test their own servers without asking first, but it prohibits denial-of-service testing and any testing of Nimbara's shared infrastructure.",
          "**Paylinx.** The card payment page is hosted by Paylinx on Paylinx's servers. Paylinx has not authorized testing of its systems, so leave it out entirely.",
          "**Timing.** Production systems may be tested only from 9:00 p.m. to 5:00 a.m. Eastern time, Monday through Thursday, April 6 to April 16, Year 2, so that clinic appointments are not disrupted.",
          "**People.** No phishing or other social engineering this year; we ran a phishing campaign in January. Please have the rules say so plainly.",
          "**Patient data.** Testers must not copy patient records off our systems. They can prove access with record counts and screenshots in which patient identifiers are masked.",
          "**Stopping.** If the testers find a critical vulnerability or signs that someone else has already broken in, or if anything they do disrupts service, they stop and call our on-call security lead at once.",
          "**Testers.** I know you suggested having our network engineers run the internal test to save money. Cobalt Ridge will do all of it.",
        ),
        p("I will sign the authorization once the draft is final. Helena"),
      ),
      exhibit(
        "activities",
        "Planned Testing Activities",
        p("**Ardmore Telehealth, Inc.**\n**Security testing planned for April, Year 2**"),
        table(
          ["No.", "Activity"],
          [
            ["A", "Cobalt Ridge testers receive one standard patient account and try to break into the patient portal from the internet."],
            ["B", "Cobalt Ridge testers plug a laptop into a network port in the Denver clinic, with no account and no network diagram, and try to reach the EHR database."],
            ["C", "Cobalt Ridge testers receive the scheduling application's source code, its architecture documents, and an administrator account, and attack the application from a workstation on the internal network."],
            ["D", "Ardmore's scanning tool signs in to every server with a service account each week and lists missing patches and weak settings, without trying to exploit any of them."],
          ],
          { widths: [60, null] },
        ),
      ),
    ],
    body: [
      p(
        "Ardmore Telehealth, Inc. provides video visits and an online patient portal for 26 outpatient clinics. Its SOC 2 examination covers security and confidentiality. You are an IT auditor in Ardmore's internal audit department, reviewing the plans for this year's penetration test by Cobalt Ridge Security, LLC, an outside firm.",
      ),
      p(
        "**Part 1.** For each activity in the *Planned Testing Activities* exhibit, select in column B the kind of test it is. " +
          ANY_TIMES,
      ),
      grid("test-types", [300, 515], [
        [head("Activity"), head("Kind of test")],
        [
          cell("A. Patient portal, with one standard account"),
          testType(
            "Gray-box test, external",
            "Testers who start with some information, here a standard user account, run a gray-box test, which simulates an attacker with a foothold. They attack from the internet, so the test is external.",
          ),
        ],
        [
          cell("B. Laptop in the Denver clinic, with no account or diagram"),
          testType(
            "Black-box test, internal",
            "The testers know nothing beyond what they can find, which makes the test black-box, but they start from inside the network, so it is internal: it shows what an intruder or visitor with a network port could reach.",
          ),
        ],
        [
          cell("C. Scheduling application, with source code and architecture documents"),
          testType(
            "White-box test, internal",
            "Testers given full information, including designs and source code, run a white-box test, a thorough review of the design and code. They work from a workstation on the internal network, so the test is internal.",
          ),
        ],
        [
          cell("D. Weekly signed-in scan for missing patches"),
          testType(
            "Vulnerability scan, not a penetration test",
            "An automated, frequent check that lists known weaknesses without trying to exploit them is a vulnerability scan; signing in makes it a credentialed scan. A penetration test is a periodic attempt by skilled testers to exploit weaknesses as an attacker would.",
          ),
        ],
      ]),
      p(
        "**Part 2.** The IT manager has drafted the rules of engagement below. Review the draft against the exhibits. " + DRS,
      ),
      review(
        "rules-of-engagement",
        rfields(
          ["To:", "Cobalt Ridge Security, LLC"],
          ["From:", "Raj Malhotra, IT Manager, Ardmore Telehealth, Inc."],
          ["Date:", "March 20, Year 2"],
          ["Subject:", "Rules of engagement for the Year 2 penetration test (draft)"],
        ),
        rp(
          "**1. Authorization.** ",
          segment(
            "authorization",
            "This test is authorized in writing by Ardmore's chief information security officer, and Cobalt Ridge will receive the signed authorization before any testing begins.",
            [
              "This test is authorized by the IT manager's email request, and written authorization will follow when testing ends.",
              "No written authorization is needed, because Cobalt Ridge is under contract with Ardmore.",
            ],
            "original",
            "Policy 9.2 requires the CISO's written authorization before testing begins, and the CISO's email promises to sign it once the draft is final. Without it, testing a system is an attack, contract or not.",
          ),
        ),
        rp(
          "**2. Scope.** In scope are Ardmore's public address block, 203.0.113.0/28, and its internal network, 10.50.0.0/16",
          segment(
            "paylinx",
            ", together with the card payment page that Paylinx hosts for Ardmore",
            [
              ", together with the card payment page that Paylinx hosts for Ardmore, provided the testers notify Paylinx when they begin",
              ", together with Nimbara Cloud's shared infrastructure on which the portal runs",
            ],
            "delete",
            "Paylinx has not authorized testing of its systems, and Nimbara prohibits testing of its shared infrastructure, so neither may be added. Notice to Paylinx is not authorization; the phrase is removed.",
          ),
          ". ",
          segment(
            "denial-of-service",
            "Testers may run denial-of-service attacks against the patient portal to measure how much traffic it can withstand.",
            [
              "Denial-of-service testing is excluded, because Nimbara Cloud's testing policy prohibits it.",
              "Testers may run denial-of-service attacks against the patient portal if they first notify Nimbara Cloud.",
            ],
            "Denial-of-service testing is excluded, because Nimbara Cloud's testing policy prohibits it.",
            "The portal runs at Nimbara, whose policy prohibits denial-of-service testing outright; notifying Nimbara would not make it allowed. The rules should state the exclusion.",
          ),
        ),
        rp(
          "**3. Timing.** ",
          segment(
            "window",
            "Testing may take place at any time from April 6 to April 16, Year 2.",
            [
              "Testing of production systems may take place only from 9:00 p.m. to 5:00 a.m. Eastern time, Monday through Thursday, from April 6 to April 16, Year 2.",
              "Testing of production systems may take place from 9:00 p.m. to 5:00 a.m. Eastern time on any day of the week, including weekends, from April 6 to April 16, Year 2.",
            ],
            "Testing of production systems may take place only from 9:00 p.m. to 5:00 a.m. Eastern time, Monday through Thursday, from April 6 to April 16, Year 2.",
            "The CISO limited production testing to overnight hours on Monday through Thursday so that appointments are not disrupted. Testing at any time ignores the window, and testing every night, weekends included, ignores the limit to Monday through Thursday.",
          ),
        ),
        rp(
          "**4. Methods.** Testing follows Cobalt Ridge's standard methodology for network and web application tests.",
          segment(
            "social-engineering",
            " Testers may send phishing emails to employees to obtain credentials for the internal test.",
            [
              " Phishing and all other forms of social engineering are out of scope for this test.",
              " Testers may send phishing emails, but only to employees in the IT department.",
            ],
            " Phishing and all other forms of social engineering are out of scope for this test.",
            "The CISO ruled out phishing and other social engineering this year and asked that the rules say so plainly, so the passage is replaced with an explicit exclusion rather than deleted or narrowed to IT staff.",
          ),
        ),
        rp(
          "**5. Patient data.** ",
          segment(
            "patient-data",
            "Testers may download copies of patient records they reach, to prove access, and will delete them when the final report is issued.",
            [
              "Testers will not copy patient records. They will prove access with record counts and screenshots in which patient identifiers are masked.",
              "Testers may download copies of patient records they reach if the copies are encrypted on the testers' laptops and destroyed when the final report is issued.",
            ],
            "Testers will not copy patient records. They will prove access with record counts and screenshots in which patient identifiers are masked.",
            "The CISO prohibited copying patient records and named the evidence testers may keep instead. Encrypting the copies, or deleting them later, still takes protected health information off Ardmore's systems.",
          ),
        ),
        rp(
          "**6. Findings.** ",
          segment(
            "stopping",
            "All findings, including critical ones, will be reported in the final report, due 15 business days after testing ends.",
            [
              "Testers will stop and call Ardmore's on-call security lead at once if they find a critical vulnerability or signs of an earlier compromise, or if their testing disrupts service. Other findings will be reported in the final report, due 15 business days after testing ends.",
              "Testers will report a critical vulnerability, signs of an earlier compromise, or any disruption of service in an email to the IT manager at the end of each night's testing, and will continue testing. All findings will be reported in the final report, due 15 business days after testing ends.",
            ],
            "Testers will stop and call Ardmore's on-call security lead at once if they find a critical vulnerability or signs of an earlier compromise, or if their testing disrupts service. Other findings will be reported in the final report, due 15 business days after testing ends.",
            "The CISO set three conditions that stop testing and call for an immediate call to the on-call security lead; waiting weeks for the report would leave a critical hole or an intruder in place. An email to the IT manager at the end of the night, with testing carried on, still leaves them in place for hours.",
          ),
          segment(
            "scans",
            " Because this test covers the same systems, Ardmore will suspend its weekly vulnerability scans until the final report is issued.",
            [
              " Because this test covers the same systems, Ardmore will run its vulnerability scans monthly instead of weekly until the final report is issued.",
              " Because this test covers the same systems, Ardmore will stop running credentialed scans.",
            ],
            "delete",
            "Policy 9.4 keeps weekly credentialed scans running during a penetration test. Scans are frequent automated checks for known weaknesses; a yearly penetration test does not replace them, so every version of the sentence is wrong and it is removed.",
          ),
        ),
        rp(
          "**7. Testers.** ",
          segment(
            "testers",
            "The test will be performed by Cobalt Ridge's certified testers, who have no role in building or operating Ardmore's systems.",
            [
              "To save cost, the internal test will be performed by Ardmore's network engineers, who know the network best.",
              "The test will be performed by Cobalt Ridge's testers together with the Ardmore engineers who configured the firewall.",
            ],
            "original",
            "Policy 9.1 requires an independent, qualified firm and bars anyone who builds or operates the systems from testing them, and the CISO assigned all testing to Cobalt Ridge. Engineers testing their own configuration are not independent.",
          ),
        ),
      ),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-ISC-00058",
    title: "Cryptography in practice: which key, hashing, certificates and key management",
    blueprint: "II-C",
    skill: "Application",
    reference: "/isc/confidentiality-privacy-and-incident-response/confidentiality-and-privacy",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "payment-procedure",
        "Payment File Procedure",
        p("**Corrigan Office Interiors, Inc.**\n**Treasury procedure T-4: sending the daily payment file to First Harbor Bank**"),
        p(
          "Corrigan and First Harbor each have an asymmetric key pair. Each holds its own private key and the other party's public key.",
        ),
        ol(
          "The ERP creates the day's payment file, about 40 MB, with up to 3,000 vendor payments.",
          "The treasury system computes the file's SHA-256 hash and encrypts the hash, so that First Harbor can confirm that the file came from Corrigan and was not changed after it left.",
          "The treasury system generates a random 256-bit AES key for this file only and encrypts the file with it.",
          "The treasury system encrypts that AES key so that only First Harbor can recover it, then sends the encrypted file, the encrypted AES key, and the encrypted hash to First Harbor's file transfer server.",
          "First Harbor recovers the AES key, decrypts the file, recomputes the file's hash, and checks it against the hash Corrigan encrypted in step 2.",
          "First Harbor returns an acknowledgment file listing any rejected payments, encrypted so that only Corrigan can read it.",
        ),
        p(
          "**Related procedure (consolidation).** Each night, Corrigan computes the SHA-256 value of its general ledger extract and posts the value on the parent company's consolidation portal. The consolidation team recomputes the value from the extract it receives and compares the two.",
        ),
      ),
      exhibit(
        "review-notes",
        "IT Security Review Notes",
        p("**Corrigan Office Interiors, Inc.**\n**Internal audit: notes from the review of encryption and key management, June, Year 2**"),
        table(
          ["No.", "Observation"],
          [
            ["1", "Backup tapes of the ERP database are encrypted with AES-256. The key is printed on a label inside the case of each tape set stored at the off-site vault."],
            ["2", "Tomas Reyes, a database administrator, manages the customer database servers and is the only administrator of the key manager that holds the database's encryption keys."],
            ["3", "On May 2, Year 2, data loss prevention logs showed that a departing IT contractor copied the file holding the HR file share's encryption key to a USB drive. The key is next due for rotation in February, Year 3."],
            ["4", "The payment-signing private key was generated inside a hardware security module (HSM) and never leaves it in readable form. It is backed up to a second HSM at the recovery site in a procedure that requires two security officers acting together."],
            ["5", "Payroll files for Year 0 and earlier are archived on a file server, encrypted with DES."],
          ],
          { widths: [50, null] },
        ),
      ),
      exhibit(
        "website-memo",
        "Memo on Website Certificate",
        fields(
          ["To:", "Internal audit"],
          ["From:", "Wen Li, IT Security Manager"],
          ["Date:", "June 18, Year 2"],
          ["Subject:", "Private key for the ordering website"],
        ),
        p(
          "Last week we found that the private key for the TLS certificate on our customer ordering website had been left on a server image we shared with a design contractor. The certificate was issued and signed by Trellis Trust Services, a certificate authority, and expires on August 31, Year 2. We generated a new key pair on June 17. The website handles about 1,400 orders a week.",
        ),
      ),
    ],
    body: [
      p(
        "Corrigan Office Interiors, Inc. designs and installs office furniture for commercial clients and pays its vendors through First Harbor Bank. You are on Corrigan's internal audit team, reviewing how the company uses encryption, hashing, and digital certificates.",
      ),
      p(
        "**Part 1.** Using the *Payment File Procedure* exhibit, select in column B the key used in each operation in column A. " +
          ANY_TIMES,
      ),
      grid("keys", [500, 315], [
        [head("Operation"), head("Key used")],
        [
          cell("Step 2: encrypting the file's hash"),
          keyUsed(
            "Corrigan's private key",
            "Encrypting a hash with the sender's private key creates a digital signature. Only Corrigan holds that key, so a hash that First Harbor can open with Corrigan's public key shows that the file came from Corrigan.",
          ),
        ],
        [
          cell("Step 4: encrypting the AES key"),
          keyUsed(
            "First Harbor's public key",
            "To keep something confidential to the recipient, encrypt it with the recipient's public key; only the recipient's private key can then decrypt it. Asymmetric encryption is used here to exchange the symmetric key safely.",
          ),
        ],
        [
          cell("Step 5: First Harbor recovering the AES key"),
          keyUsed(
            "First Harbor's private key",
            "What First Harbor's public key encrypts, only First Harbor's private key can decrypt, and that key never leaves First Harbor.",
          ),
        ],
        [
          cell("Step 5: First Harbor checking the hash Corrigan encrypted"),
          keyUsed(
            "Corrigan's public key",
            "A signature made with Corrigan's private key is verified with Corrigan's public key. If the decrypted hash matches the hash First Harbor recomputes, the file is Corrigan's and unchanged.",
          ),
        ],
        [
          cell("Step 6: encrypting the acknowledgment file"),
          keyUsed(
            "Corrigan's public key",
            "Now Corrigan is the recipient, so First Harbor encrypts with Corrigan's public key, and only Corrigan's private key can open it. The AES key from step 3 was generated for the payment file only.",
          ),
        ],
        [
          cell("Consolidation: confirming the general ledger extract was not changed"),
          keyUsed(
            "No key: a hash function only",
            "Hashing is a one-way function with no key; changing even one character of the extract changes its SHA-256 value, so matching values show integrity. Hashing provides no confidentiality.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each observation in the *IT Security Review Notes* exhibit, select in column B whether it describes sound key management or, if not, the weakness it shows. " +
          ANY_TIMES,
      ),
      grid("key-management", [300, 515], [
        [head("Observation"), head("Evaluation")],
        [
          cell("1. Backup tape encryption key"),
          keyFinding(
            "Weakness: the key is kept with the data it protects",
            "Keys must be stored apart from the data they protect. Anyone who steals a tape set gets the key printed inside the case, so the AES-256 encryption protects nothing.",
          ),
        ],
        [
          cell("2. Customer database keys"),
          keyFinding(
            "Weakness: one person controls both the data and its keys",
            "Key management depends on separation of duties. The administrator who runs the database also controls the only system holding its keys, so the encryption does not protect the data from that administrator, and no one else can check what is done with the keys.",
          ),
        ],
        [
          cell("3. HR file share key"),
          keyFinding(
            "Weakness: the key was not replaced after a suspected compromise",
            "Keys are rotated on a schedule and at once when a compromise is suspected, with the data re-encrypted under the new key. Waiting until February, Year 3 leaves the share readable by whoever holds the copied key.",
          ),
        ],
        [
          cell("4. Payment-signing key"),
          keyFinding(
            "Sound key management practice",
            "Generating the key inside an HSM so that it never exists in readable form, and backing it up to a second HSM under dual control, are sound practices.",
          ),
        ],
        [
          cell("5. Archived payroll files"),
          keyFinding(
            "Weakness: the encryption algorithm is obsolete",
            "DES is obsolete and can be broken; AES is the current standard. The files should be re-encrypted with AES.",
          ),
        ],
      ]),
      p("**Part 3.** Answer the questions below."),
      grid("certificates", [430, 385], [
        [head("Question"), head("Answer")],
        [
          cell(
            "In step 5 of the *Payment File Procedure*, how can First Harbor be confident that the public key it uses belongs to Corrigan?",
          ),
          pick(
            [
              "Corrigan emailed the key from its treasurer's account",
              "A certificate authority it trusts signed a certificate binding the key to Corrigan",
              "The key is 4,096 bits long",
              "First Harbor hashes the key with SHA-256 each day and compares the value with the day before",
            ],
            "A certificate authority it trusts signed a certificate binding the key to Corrigan",
            "Public key infrastructure supplies that trust: a certificate authority verifies the identity and signs a digital certificate binding the public key to it. An email can be forged, a key's length says nothing about whose it is, and an unchanged hash shows only that the key has not changed since First Harbor received it.",
          ),
        ],
        [
          cell(
            "Using the *Memo on Website Certificate*, what else must happen, besides generating a new key pair, to keep someone holding the exposed key from passing off a fake site as Corrigan's?",
          ),
          pick(
            [
              "Nothing more, since the certificate holds only the public key",
              "Trellis revokes the old certificate, and Corrigan obtains a new certificate for the new key pair",
              "Corrigan publishes its new public key on the website",
              "Trellis issues a certificate for the new key pair, and the old certificate stays valid until it expires on August 31",
            ],
            "Trellis revokes the old certificate, and Corrigan obtains a new certificate for the new key pair",
            "Until it expires on August 31, the old certificate still vouches for whoever holds the exposed private key, so a new certificate alone is not enough. The certificate authority must revoke the old one, which lists it on the certificate revocation list, and issue a certificate for the new key pair.",
          ),
        ],
      ]),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-ISC-00059",
    title: "Incident response metrics and plan requirements: response times, escalation, evidence and notification",
    blueprint: "II-D",
    skill: "Application",
    reference: "/isc/confidentiality-privacy-and-incident-response/incident-response",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "plan",
        "Incident Response Plan Excerpt",
        p("**Glenhaven Property Management, Inc.**\n**Incident response plan, Sections 5 and 6 (excerpt)**"),
        p("**Section 5: metrics and targets**"),
        ul(
          "**5.1 Time to detect** runs from the earliest malicious activity the investigation identifies to the time the security operations center opens the incident ticket. Target: a mean time to detect for the quarter of 24 hours or less.",
          "**5.2 Time to respond** runs from the time the ticket is opened to the time the on-call analyst acknowledges it. Targets for each incident: critical, 15 minutes; high, 30 minutes; medium, 4 hours; low, 1 business day.",
          "**5.3 Time to contain** runs from the time the ticket is opened to the time containment is confirmed. Targets for each incident: critical, 4 hours; high, 8 hours; medium, 3 business days; low, 10 business days.",
          "**5.4 Reporting.** Each quarter, the CISO reports the mean of each measure across all incidents in the quarter to the audit committee.",
        ),
        p("**Section 6: escalation, evidence and notification**"),
        ul(
          "**6.1 Escalation.** For a critical or high incident, the on-call analyst calls the CISO within 30 minutes after acknowledging the ticket. Medium and low incidents are reported to the CISO in the weekly security summary.",
          "**6.2 Evidence.** Before a server involved in a critical or high incident is wiped or rebuilt, the responders make a forensic image of its disks and record the image and its hash value in the incident's evidence log.",
          "**6.3 Tenant notices.** When an incident results in the acquisition of tenants' personal information, the privacy officer sends written notice to every affected tenant within 10 days after containment is confirmed.",
          "**6.4 Cyber insurer.** For each critical incident, and each incident that requires tenant notices under 6.3, the CISO reports the incident to the cyber insurer's breach hotline within 72 hours after the ticket is opened.",
        ),
      ),
      exhibit(
        "incident-log",
        "Incident Log",
        p("**Glenhaven Property Management, Inc.**\n**Security incidents, third quarter, Year 2. All times Eastern.**"),
        table(
          ["Incident", "Severity", "Description", "Earliest malicious activity", "Ticket opened", "Acknowledged", "Containment confirmed", "Closed"],
          [
            ["INC-301", "High", "Tenant portal account takeover from a phished password", "Jul. 8, 2:10 p.m.", "Jul. 9, 8:40 a.m.", "Jul. 9, 8:58 a.m.", "Jul. 9, 12:25 p.m.", "Jul. 12"],
            ["INC-317", "Critical", "Ransomware on the leasing file server", "Aug. 2, 11:30 p.m.", "Aug. 3, 12:30 a.m.", "Aug. 3, 12:56 a.m.", "Aug. 3, 4:15 a.m.", "Aug. 9"],
            ["INC-322", "Medium", "Commodity malware on a leasing agent's laptop", "Aug. 19, 10:00 a.m.", "Aug. 19, 10:30 a.m.", "Aug. 19, 12:00 p.m.", "Aug. 20, 9:30 a.m.", "Aug. 21"],
            ["INC-340", "High", "Tenant records sent out through a maintenance vendor's compromised account", "Sep. 3, 6:00 a.m.", "Sep. 5, 10:00 a.m.", "Sep. 5, 10:20 a.m.", "Sep. 5, 8:30 p.m.", "Sep. 19"],
          ],
          { widths: [90, 80, null, 130, 125, 125, 130, 70] },
        ),
        p("**Escalations and notifications, third quarter, Year 2**"),
        table(
          ["Incident", "Notice", "Given by", "Date and time"],
          [
            ["INC-301", "Call to the CISO", "On-call analyst", "Jul. 9, 9:10 a.m."],
            ["INC-317", "Call to the CISO", "On-call analyst", "Aug. 3, 1:20 a.m."],
            ["INC-317", "Report to the cyber insurer's breach hotline", "CISO", "Aug. 3, 3:40 p.m."],
            ["INC-322", "Entry in the weekly security summary sent to the CISO", "Security operations manager", "Aug. 23, 9:00 a.m."],
            ["INC-340", "Call to the CISO", "On-call analyst", "Sep. 5, 10:35 a.m."],
            ["INC-340", "Report to the cyber insurer's breach hotline", "CISO", "Sep. 8, 3:00 p.m."],
            ["INC-340", "Written notices mailed to 1,190 affected tenants", "Privacy officer", "Sep. 12"],
          ],
          { widths: [90, null, 220, 170] },
        ),
        p(
          "In INC-340 the attacker acquired the names, phone numbers and bank account numbers of 1,214 tenants. The other 24 affected tenants were left off the mailing list in error and had not been notified when the incident was closed. No tenant personal information was acquired in INC-301, INC-317 or INC-322.",
        ),
      ),
      exhibit(
        "timeline",
        "INC-317 Response Record",
        p("**INC-317: ransomware on the leasing file server, response record (excerpt)**"),
        table(
          ["Date and time", "Entry"],
          [
            ["Jun. 12, Year 2", "The response team ran a tabletop exercise on a ransomware scenario and added the backup vendor's emergency number to the plan's call list."],
            ["Aug. 3, 12:56 a.m.", "The on-call analyst acknowledged the ticket and compared the endpoint detection alerts with the file server's logs."],
            ["Aug. 3, 1:12 a.m.", "The analyst confirmed that files were being encrypted and rated the incident critical."],
            ["Aug. 3, 1:20 a.m.", "The analyst called the CISO with a summary of the incident."],
            ["Aug. 3, 1:25 a.m.", "The analyst disconnected the file server from the network and disabled the service account the attacker had used."],
            ["Aug. 3, 9:00 a.m. to Aug. 5", "The team wiped the server's disks, rebuilt the server from the standard clean image, restored the file shares from the immutable backup, and verified the restored file counts before users reconnected."],
            ["Aug. 16, Year 2", "The team held a lessons-learned meeting, added a SIEM rule for mass file renaming, and updated the plan."],
          ],
          { widths: [190, null] },
        ),
        p("Evidence log for INC-317: no items recorded."),
      ),
    ],
    body: [
      p(
        "Glenhaven Property Management, Inc. manages 14,000 apartment units for property owners. You are an IT auditor in Glenhaven's internal audit department, testing whether the security team responded to the third quarter's incidents as the incident response plan requires, before the CISO reports the quarter's metrics to the audit committee.",
      ),
      p("**Part 1.** Using the *Incident Response Plan Excerpt* and the *Incident Log*, enter the amounts in column B."),
      ul(
        "Enter hours and minutes to two decimal places where they are not whole numbers (for example, 3.75).",
        "Means are taken across all four incidents in the log.",
      ),
      grid("metrics", [560, 255], [
        [head("Measure"), head("Amount")],
        [
          cell("Time to detect INC-340 (hours)"),
          num(
            52,
            "From the earliest malicious activity, September 3 at 6:00 a.m., to the ticket, September 5 at 10:00 a.m.: 48 hours to September 5 at 6:00 a.m., plus 4 hours = 52 hours.",
          ),
        ],
        [
          cell("Mean time to detect for the quarter (hours)"),
          num(
            18,
            "INC-301: July 8, 2:10 p.m. to July 9, 8:40 a.m. = 18.5 hours. INC-317: 11:30 p.m. to 12:30 a.m. = 1 hour. INC-322: 0.5 hours. INC-340: 52 hours. (18.5 + 1 + 0.5 + 52) ÷ 4 = 72 ÷ 4 = 18.00 hours, within the 24-hour target even though INC-340 alone took 52 hours.",
            decimals(2),
          ),
        ],
        [
          cell("Mean time to respond for the quarter (minutes)"),
          num(
            38.5,
            "Ticket to acknowledgment: INC-301, 18 minutes; INC-317, 26; INC-322, 90; INC-340, 20. (18 + 26 + 90 + 20) ÷ 4 = 154 ÷ 4 = 38.50 minutes. The clock starts when the ticket is opened, not at the earliest malicious activity.",
            decimals(2),
          ),
        ],
        [
          cell("Mean time to contain for the quarter (hours)"),
          num(
            10.25,
            "Ticket to containment confirmed: INC-301, 8:40 a.m. to 12:25 p.m. = 3.75 hours; INC-317, 12:30 to 4:15 a.m. = 3.75; INC-322, August 19, 10:30 a.m. to August 20, 9:30 a.m. = 23; INC-340, 10:00 a.m. to 8:30 p.m. = 10.5. (3.75 + 3.75 + 23 + 10.5) ÷ 4 = 41 ÷ 4 = 10.25 hours. The closing dates are not containment.",
            decimals(2),
          ),
        ],
      ]),
      p(
        "**Part 2.** For each incident, compare the time to respond and the time to contain with the targets for its severity, and select the result in column B. " +
          ANY_TIMES,
      ),
      grid("targets", [400, 415], [
        [head("Incident"), head("Result")],
        [
          cell("INC-301 (high)"),
          targets(
            "Met both targets",
            "Response took 18 minutes against a 30-minute target, and containment 3.75 hours against an 8-hour target.",
          ),
        ],
        [
          cell("INC-317 (critical)"),
          targets(
            "Missed the response target only",
            "Acknowledgment took 26 minutes against the 15-minute target for a critical incident, a deviation from the plan. Containment took 3.75 hours, within the 4-hour target.",
          ),
        ],
        [
          cell("INC-322 (medium)"),
          targets(
            "Met both targets",
            "Response took 90 minutes against a 4-hour target, and containment 23 hours against 3 business days. Measured against the critical or high targets it would look late, but the plan sets targets by severity.",
          ),
        ],
        [
          cell("INC-340 (high)"),
          targets(
            "Missed the containment target only",
            "Response took 20 minutes, within 30, but containment took 10.5 hours against the 8-hour target for a high incident. Its 52-hour detection affects the quarter's mean time to detect, which has no per-incident target.",
          ),
        ],
      ]),
      p(
        "**Part 3.** Using the exhibits, select in column B the result of testing each response in column A against the section of the plan shown. " +
          ANY_TIMES,
      ),
      grid("compliance", [500, 315], [
        [head("Response tested"), head("Result")],
        [
          cell("INC-317: call to the CISO within 30 minutes (section 6.1)"),
          compliance(
            "Met",
            "Section 6.1 starts the 30 minutes when the analyst acknowledges the ticket, at 12:56 a.m., and the analyst called the CISO at 1:20 a.m., 24 minutes later. Measuring from the ticket's opening at 12:30 a.m. gives 50 minutes and a deviation that did not happen.",
          ),
        ],
        [
          cell("INC-317: forensic image before the server was rebuilt (section 6.2)"),
          compliance(
            "Not met: not done",
            "The team wiped and rebuilt the server without imaging its disks, and the evidence log has no items. The standard clean image used for the rebuild is a fresh copy of the operating system, not a forensic image of the attacked server's disks.",
          ),
        ],
        [
          cell("INC-322: call to the CISO within 30 minutes (section 6.1)"),
          compliance(
            "Not required: the requirement does not cover the incident",
            "INC-322 is a medium incident, and section 6.1 requires a call only for critical and high incidents. Medium incidents go in the weekly security summary, where INC-322 appeared on August 23, so the absence of a call is not a deviation.",
          ),
        ],
        [
          cell("INC-340: written notices to affected tenants (section 6.3)"),
          compliance(
            "Not met: done for only some of those covered",
            "The notices went out on September 12, within 10 days after containment was confirmed on September 5, but to only 1,190 of the 1,214 affected tenants. Section 6.3 requires notice to every affected tenant, so the 24 left off the list are a deviation even though the timing was met.",
          ),
        ],
        [
          cell("INC-340: report to the cyber insurer (section 6.4)"),
          compliance(
            "Not met: done later than the plan allows",
            "INC-340 required tenant notices, so section 6.4 applies, and its 72 hours ran from the ticket's opening, September 5 at 10:00 a.m., to September 8 at 10:00 a.m. The CISO reported at 3:00 p.m. that day, 77 hours after the ticket. Measured from containment at 8:30 p.m. on September 5 it would be 66.5 hours, but the plan's clock starts at the ticket.",
          ),
        ],
      ]),
    ],
  },

  /* ---------------------------------------------------------------------- */
  {
    kind: "tbs",
    id: "TBS-ISC-00060",
    title: "Reporting on a SOC 2 examination: changes, subsequent events and written representations",
    blueprint: "III-B",
    skill: "Application",
    reference: "/isc/soc-engagements/planning-and-performing-soc-engagements",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "engagement-summary",
        "Engagement Summary",
        fields(
          ["To:", "Engagement file, Verrill Point Software, Inc."],
          ["From:", "Engagement manager, Abernathy & Coyle LLP"],
          ["Date:", "March 2, Year 2"],
          ["Subject:", "SOC 2 Type 2 examination of StaffLedger: status before release"],
        ),
        ul(
          "**Scope:** StaffLedger, Verrill's cloud human resources and payroll platform, for January 1 to December 31, Year 1, covering the security and availability categories.",
          "**Subservice organization:** Cumberline Data Centers housed StaffLedger's servers throughout Year 1. Management presents Cumberline by the inclusive method, and Cumberline's management has provided its own assertion.",
          "**User entities:** about 1,100 employers.",
        ),
        table(
          ["Step", "Date"],
          [
            ["Tests of controls completed", "February 24, Year 2"],
            ["Management's final description and signed assertion expected", "March 5, Year 2"],
            ["Planned date of the service auditor's report", "March 6, Year 2"],
            ["Planned delivery of the report to Verrill", "March 9, Year 2"],
          ],
          { widths: [null, 220] },
        ),
      ),
      exhibit(
        "matters",
        "Matters for the Engagement Partner",
        p("**Abernathy & Coyle LLP: matters noted in completing the StaffLedger examination**"),
        table(
          ["Matter", "Facts"],
          [
            ["A", "On June 15, Year 1, Verrill replaced ticket-based access provisioning with an identity governance tool. The revised description gives the date and describes provisioning before and after the change. The team tested both, with no exceptions."],
            ["B", "On September 1, Year 1, Verrill replaced its change advisory board with an automated approval pipeline. The description presents only the pipeline, as though it had operated all year, and management declines to add the earlier process. The team judges the omission material but confined to change management."],
            ["C", "On January 20, Year 2, Verrill learned that an attacker had used a stolen administrator account to sign in to StaffLedger from November 3 to December 12, Year 1."],
            ["D", "On February 9, Year 2, Verrill moved StaffLedger's servers from Cumberline to a new colocation provider. The team concludes that users would be misled if they did not know of the move. Management declines to mention it in the description."],
            ["E", "Throughout Year 1, Verrill applied vendors' monthly security patches to its servers through its normal change process, as the description says. The team tested the patching control with no exceptions."],
          ],
          { widths: [80, null] },
        ),
      ),
      exhibit(
        "counsel-email",
        "Email from Verrill's General Counsel",
        fields(
          ["From:", "Simone Adeyemi, General Counsel, Verrill Point Software, Inc."],
          ["To:", "Engagement partner, Abernathy & Coyle LLP"],
          ["Sent:", "March 3, Year 2"],
          ["Subject:", "Representation letter"],
        ),
        p(
          "We have reviewed your draft representation letter. Management will sign it, with one exception: we will not represent that we have disclosed to you all system incidents known to us. Our security team is still looking into a report from an employee, and we prefer not to make that statement until they finish. We do not expect anything to come of it.",
        ),
        p("Simone"),
      ),
    ],
    body: [
      p(
        "Abernathy & Coyle LLP is completing its SOC 2 Type 2 examination of Verrill Point Software, Inc.'s StaffLedger system for the year ended December 31, Year 1. You are the engagement senior, preparing the engagement partner's decisions on how the matters noted affect management's description and the service auditor's report.",
      ),
      p(
        "**Part 1.** For each matter in the *Matters for the Engagement Partner* exhibit, and for matter F below, select in column B how it affects the description or the report. " +
          ANY_TIMES,
      ),
      p(
        "Matter F: Assume the report is dated March 6, Year 2, and issued. On April 14, Year 2, a former Verrill employee tells the engagement partner that the restore tests reported for the fourth quarter of Year 1 were never performed and that the sign-offs the team inspected were fabricated.",
      ),
      grid("matters-effect", [200, 615], [
        [head("Matter"), head("Effect")],
        [
          cell("A. Identity governance tool"),
          matterEffect(
            "Described in the description with its date and the controls before and after it; the opinion is not modified",
            "A Type 2 description must give the relevant details of significant changes during the period, with the date and how the system differed before and after. The revised description does, and both sets of controls passed, so nothing calls for a modification.",
          ),
        ],
        [
          cell("B. Change approval pipeline"),
          matterEffect(
            "The opinion on the description is qualified for the omission",
            "Leaving out a significant change, and the controls that operated through August, misstates the description. The omission is material but confined to change management, not pervasive, so the opinion on the description is qualified rather than adverse; an emphasis paragraph cannot cure an omission.",
          ),
        ],
        [
          cell("C. Stolen administrator account"),
          matterEffect(
            "Evaluated for its effect on the description, as a system incident, and on the opinions on the controls",
            "Learned after the period but before the report date, the breach is a subsequent event that gives evidence about conditions during the period, November to December, Year 1. It may need disclosure as a system incident and may affect the opinions on the access controls.",
          ),
        ],
        [
          cell("D. Move to a new colocation provider"),
          matterEffect(
            "Disclosed as an event after the period, by management or else in the service auditor's report; the opinions are not affected",
            "The move is a condition that arose after the period, so it does not affect the opinions on Year 1. Users would be misled without knowing of it, so it must be disclosed; when management declines, the service auditor discloses it in the report.",
          ),
        ],
        [
          cell("E. Monthly security patches"),
          matterEffect(
            "No effect on the description or the report",
            "Routine patching through the normal change process is the control operating as described, not a significant change to the system. It was tested without exceptions, so it changes nothing in the description or the report.",
          ),
        ],
        [
          cell("F. Report of fabricated restore tests"),
          matterEffect(
            "Discussed with management to decide whether the report already issued must be revised",
            "Facts that come to light after the report date, and that might have changed the report had they been known, are subsequently discovered facts. The service auditor discusses them with management, decides whether the report would have been affected, and if so works with management to inform users.",
          ),
        ],
      ]),
      p("**Part 2.** Answer the questions below about management's written representations."),
      grid("representations", [400, 415], [
        [head("Question"), head("Answer")],
        [
          cell("From whom must the service auditor obtain written representations?"),
          pick(
            [
              "Verrill's management only",
              "Verrill's management and Cumberline's management",
              "Verrill's management and the management of each user entity",
              "Cumberline's management only",
            ],
            "Verrill's management and Cumberline's management",
            "Written representations are required in every SOC 2 engagement. Under the inclusive method the subservice organization's controls are part of the description and Cumberline gives its own assertion, so its management also provides representations. User entities give none.",
          ),
        ],
        [
          cell("Through what date must management represent that it has disclosed events after the period that could significantly affect its assertion?"),
          pick(
            [
              "December 31, Year 1, the end of the period",
              "February 24, Year 2, when tests of controls were completed",
              "March 6, Year 2, the date of the service auditor's report",
              "March 9, Year 2, when the report is delivered",
            ],
            "March 6, Year 2, the date of the service auditor's report",
            "Representations are dated as of the date of the service auditor's report, so they cover events right up to the end of the service auditor's work. Matter D, on February 9, shows why the end of the period or the end of testing would be too early.",
          ),
        ],
        [
          cell("How does the general counsel's refusal affect the engagement?"),
          pick(
            [
              "No effect, because the tests found no undisclosed incidents",
              "An emphasis-of-matter paragraph, with the opinion unmodified",
              "A scope limitation that generally rules out an unmodified opinion",
              "An adverse opinion on the description, because a system incident may be undisclosed",
            ],
            "A scope limitation that generally rules out an unmodified opinion",
            "Refusing a requested representation is a scope limitation. The service auditor discusses it with management, reconsiders management's integrity and the reliability of other evidence, and depending on what is missing may qualify, disclaim, or withdraw. An adverse opinion is for misstatements the evidence shows, not for missing evidence.",
          ),
        ],
      ]),
    ],
  },
];
