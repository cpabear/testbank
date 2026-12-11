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

/* ---- TBS-ISC-00011: SQL query results ----------------------------------- */

const VALUE = "Value returned";
const ROWS = "Number of rows returned";

/* ---- TBS-ISC-00012: keys, relationships and normal forms ----------------- */

const keyRole = picker(["Primary key (single field)", "Composite primary key", "Foreign key", "Alternate key", "Non-key field"]);
const cardinality = picker(["One-to-one", "One-to-many", "Many-to-many"]);
const normalForm = picker([
  "Breaks first normal form: more than one value in the field",
  "Breaks second normal form: depends on part of the key",
  "Breaks third normal form: depends on a non-key field",
  "No problem: depends on the whole key and nothing else",
]);

/* ---- TBS-ISC-00013: storage, schemas and the data life cycle ------------- */

const storage = picker(["Operational database", "Data warehouse", "Data mart", "Data lake"]);
const stage = picker(["Creation or collection", "Storage", "Active use", "Archival", "Disposition"]);

/* ---- TBS-ISC-00014: integrating vendor payments ------------------------- */

const challenge = picker(["Format differences", "Duplicate records", "Data quality", "Timing", "Meaning"]);

/* ---- TBS-ISC-00015: reading a process model ------------------------------ */

const issue = picker([
  "Segregation of duties conflict",
  "Missing control",
  "Duplicate entry of data already in the system",
  "Rework loop",
  "Document that no one uses",
  "Control point that needs no change",
]);

/* ---- TBS-ISC-00017: choosing the query ---------------------------------- */

const query = picker([
  "Query A",
  "Query B",
  "Query C",
  "Query D",
  "Query E",
  "Query F",
  "Query G",
  "Query H",
  "Query I",
  "Query J",
  "Query K",
  "None of the queries",
]);

/* ---- TBS-ISC-00018: data quality dimensions ------------------------------ */

const dimension = picker(["Accuracy", "Completeness", "Consistency", "Timeliness", "Uniqueness", "Validity"]);

/* ---- TBS-ISC-00019: ERP modules and interface controls ------------------- */

const erpModule = picker([
  "Financial accounting",
  "Management accounting",
  "Human resources",
  "Procurement",
  "Sales and distribution",
  "Production planning",
  "Treasury",
]);
const interfaceControl = picker([
  "Trading partner agreement",
  "Functional acknowledgment of each transmission",
  "Edit check against the customer master file and price list",
  "Comparison of record counts and control totals on both sides",
  "Encryption of documents in transit",
  "Restricted custody of the private keys",
  "Reconciliation of blockchain records to the ERP records",
]);

export const simulations: TbsQuestion[] = [
  {
    kind: "tbs",
    id: "TBS-ISC-00011",
    title: "SQL queries: results of SELECT, JOIN, WHERE and GROUP BY",
    blueprint: "I-B",
    skill: "Application",
    reference: "/isc/data-management/sql-queries",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "tables",
        "Database Tables",
        p(
          "**Ravenhurst Lighting Supply Co.**\n**Receivables database: extract of the Customers and Invoices tables**\nExtracted January 9, Year 3. The tables hold no other rows.",
        ),
        p("**Customers**"),
        table(
          ["CustomerID", "CustomerName", "Region", "CreditLimit"],
          [
            ["310", "Ashby Electric", "East", "40000"],
            ["320", "Brennan Builders", "West", "25000"],
            ["330", "Corliss Contracting", "East", "NULL"],
            ["340", "Dalton Facilities", "South", "60000"],
            ["350", "Everly Homes", "West", "15000"],
            ["360", "Fenwick Hospitality", "North", "30000"],
          ],
          { align: ["right", "left", "left", "right"] },
        ),
        p("**Invoices**"),
        table(
          ["InvoiceID", "CustomerID", "FiscalYear", "Period", "Amount", "Status"],
          [
            ["7101", "360", "1", "12", "8000", "Paid"],
            ["7102", "320", "2", "1", "12500", "Paid"],
            ["7103", "310", "2", "3", "22000", "Open"],
            ["7104", "340", "2", "4", "31000", "Paid"],
            ["7105", "330", "2", "6", "9000", "Disputed"],
            ["7106", "350", "2", "7", "4500", "Open"],
            ["7107", "340", "2", "9", "18000", "Open"],
            ["7108", "390", "2", "10", "6200", "Open"],
            ["7109", "320", "2", "11", "15000", "NULL"],
            ["7110", "310", "2", "12", "11000", "Disputed"],
            ["7111", "310", "2", "12", "27000", "Open"],
            ["7112", "350", "3", "1", "5000", "Open"],
          ],
          { align: ["right", "right", "right", "right", "right", "left"] },
        ),
        p("NULL marks a value that is missing. It is not zero and not blank text."),
      ),
      exhibit(
        "dictionary",
        "Data Dictionary Excerpt",
        p("**Ravenhurst Lighting Supply Co.**\n**Receivables database: data dictionary (excerpt)**"),
        table(
          ["Table and field", "Definition"],
          [
            ["Customers.CustomerID", "Primary key. Identifies each customer."],
            ["Customers.Region", "The customer's sales region: East, West, North or South."],
            [
              "Customers.CreditLimit",
              "The credit limit approved by the credit department, in whole dollars. NULL until the credit department sets a limit.",
            ],
            ["Invoices.InvoiceID", "Primary key, assigned by the billing system."],
            [
              "Invoices.CustomerID",
              "The customer billed. The billing system does not enforce this field as a foreign key to Customers.",
            ],
            [
              "Invoices.FiscalYear",
              "The number of the fiscal year in which the invoice was issued: 1 for Year 1, 2 for Year 2, and so on. Ravenhurst's fiscal year is the calendar year.",
            ],
            ["Invoices.Period", "The month of the fiscal year in which the invoice was issued, from 1 (January) to 12 (December)."],
            ["Invoices.Amount", "The invoice total in whole dollars, including sales tax."],
            ["Invoices.Status", "Open, Paid or Disputed. NULL when the billing clerk has not yet assigned a status."],
          ],
          { widths: [190, null] },
        ),
        p("The database runs on the company's cloud-hosted database service and is backed up each night."),
      ),
    ],
    body: [
      p(
        "Ravenhurst Lighting Supply Co. sells lighting fixtures on credit to contractors and facility managers. You are a staff member in Ravenhurst's internal audit department, which is testing controls over credit and receivables for the year ended December 31, Year 2. Before the team relies on any query output, the audit manager has asked you to work out what each of the queries below returns from the extract of the receivables database in the exhibits.",
      ),
      p(
        "Each query in column A was run exactly as written against the tables in the *Database Tables* exhibit. For each query, enter in column C the result that column B describes.",
      ),
      ul("Enter whole numbers.", "If a count is zero, or a query returns no rows, enter a zero."),
      grid("results", [500, 140, 175], [
        [head("Query"), head("Enter"), head("Result")],
        [
          cell("SELECT COUNT(\\*) FROM Invoices WHERE FiscalYear = 2 AND Status <> 'Paid'"),
          cell(VALUE),
          num(
            7,
            "The Year 2 rows are invoices 7102 to 7111. Invoices 7102 and 7104 are Paid, and 7109 has a NULL status: comparing NULL with 'Paid' is unknown, not true, so WHERE drops it. That leaves 7103, 7105, 7106, 7107, 7108, 7110 and 7111, a count of 7. Counting 7109 as not paid gives 8, the usual mistake.",
          ),
        ],
        [
          cell("SELECT SUM(Amount) FROM Invoices WHERE Status = 'Open' OR Status = 'Disputed' AND Amount > 10000"),
          cell(VALUE),
          num(
            93700,
            "AND is applied before OR, so the condition reads Status = 'Open' OR (Status = 'Disputed' AND Amount > 10000). Every open invoice of any year counts: $22,000 + $4,500 + $18,000 + $6,200 + $27,000 + $5,000 = $82,700. The only disputed invoice over $10,000 is 7110, $11,000, so the sum is $82,700 + $11,000 = $93,700. With parentheses around the two status tests, it would be $78,000.",
          ),
        ],
        [
          cell(
            "SELECT SUM(i.Amount) FROM Invoices AS i INNER JOIN Customers AS c ON i.CustomerID = c.CustomerID WHERE c.Region = 'West' AND i.FiscalYear = 2",
          ),
          cell(VALUE),
          num(
            32000,
            "The West customers are 320 (Brennan Builders) and 350 (Everly Homes). Their Year 2 invoices are 7102 ($12,500), 7109 ($15,000) and 7106 ($4,500): $12,500 + $15,000 + $4,500 = $32,000. Status does not matter here, and Everly's invoice 7112 is in Year 3; including it gives $37,000.",
          ),
        ],
        [
          cell(
            "SELECT COUNT(\\*) FROM Customers AS c LEFT JOIN Invoices AS i ON c.CustomerID = i.CustomerID AND i.FiscalYear = 2 WHERE i.InvoiceID IS NULL",
          ),
          cell(VALUE),
          num(
            1,
            "The left join keeps every customer and, because the year test sits in the ON clause, matches only Year 2 invoices. Fenwick Hospitality (360) has only invoice 7101, from Year 1, so it has no match and its InvoiceID is NULL; every other customer has a Year 2 invoice. The count is 1. Invoice 7108 plays no part, because the query starts from Customers.",
          ),
        ],
        [
          cell(
            "SELECT CustomerID, SUM(Amount) AS Total FROM Invoices WHERE FiscalYear = 2 GROUP BY CustomerID HAVING SUM(Amount) > 30000",
          ),
          cell(ROWS),
          num(
            2,
            "Year 2 totals by customer: 310, $22,000 + $11,000 + $27,000 = $60,000; 320, $12,500 + $15,000 = $27,500; 330, $9,000; 340, $31,000 + $18,000 = $49,000; 350, $4,500; and 390, $6,200. HAVING keeps the groups whose total exceeds $30,000, customers 310 and 340, so the query returns 2 rows. Testing each invoice against $30,000, as WHERE would, finds only invoice 7104.",
          ),
        ],
        [
          cell("SELECT AVG(CreditLimit) FROM Customers"),
          cell(VALUE),
          num(
            34000,
            "AVG ignores NULLs, so Corliss Contracting's missing limit is left out of both the total and the count: ($40,000 + $25,000 + $60,000 + $15,000 + $30,000) ÷ 5 = $170,000 ÷ 5 = $34,000. Dividing by all 6 customers, about $28,333, is the mistake to avoid.",
          ),
        ],
        [
          cell("SELECT COUNT(DISTINCT CustomerID) FROM Invoices WHERE FiscalYear = 2 AND Period BETWEEN 10 AND 12"),
          cell(VALUE),
          num(
            3,
            "BETWEEN includes both endpoints, so periods 10, 11 and 12 qualify: invoices 7108 (customer 390), 7109 (320), 7110 (310) and 7111 (310). DISTINCT counts customer 310 once, and customer 390 counts even though it is not in Customers, so the result is 3. Counting rows gives 4, and leaving out the endpoints gives 1.",
          ),
        ],
        [
          cell(
            "SELECT SUM(i.Amount) FROM Invoices AS i INNER JOIN Customers AS c ON i.CustomerID = c.CustomerID WHERE i.FiscalYear = 2",
          ),
          cell(VALUE),
          num(
            150000,
            "Year 2 invoices total $156,200, but an inner join keeps only invoices whose CustomerID is found in Customers. Invoice 7108, $6,200 billed to customer 390, has no match and drops out: $156,200 - $6,200 = $150,000. This is why a query's total is reconciled to the ledger before it is relied on.",
          ),
        ],
      ]),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-ISC-00012",
    title: "Relational database design: keys, relationships and normalization",
    blueprint: "I-B",
    skill: "Application",
    reference: "/isc/data-management/normalization-and-database-review",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "design",
        "Draft Table Design",
        p("**Thistledown Engineering LLP**\n**Time and billing database: draft table design**\nPrepared by the IT manager, October 20, Year 2"),
        table(
          ["Table", "Fields", "Primary key", "Notes"],
          [
            ["Clients", "ClientID, ClientName, BillingAddress", "ClientID", ""],
            [
              "Projects",
              "ProjectID, ProjectName, ClientID, ClientName, PartnerID, FeeCap",
              "ProjectID",
              "ClientID holds the ClientID of the project's client. PartnerID holds the EmployeeID of the partner in charge.",
            ],
            [
              "Employees",
              "EmployeeID, TaxID, EmployeeName, ManagerID, HomeOffice",
              "EmployeeID",
              "TaxID is declared NOT NULL and UNIQUE. ManagerID holds the EmployeeID of the employee's manager.",
            ],
            [
              "Assignments",
              "ProjectID, EmployeeID, EmployeeName, BudgetHours, BillingRate, TasksAssigned",
              "ProjectID and EmployeeID, together",
              "ProjectID refers to Projects and EmployeeID to Employees.",
            ],
            [
              "EmployeeClearances",
              "EmployeeID, ClearanceLevel, GrantedOn",
              "EmployeeID",
              "EmployeeID also refers to Employees.EmployeeID.",
            ],
          ],
          { widths: [130, 210, 120, null] },
        ),
      ),
      exhibit(
        "rows",
        "Sample Rows",
        p("**Thistledown Engineering LLP**\n**Rows from the billing spreadsheet, as they would be loaded**"),
        p("**Projects**"),
        table(
          ["ProjectID", "ProjectName", "ClientID", "ClientName", "PartnerID", "FeeCap ($)"],
          [
            ["P-410", "Esterly pump station upgrade", "C-31", "Town of Esterly", "E-101", "250,000"],
            ["P-415", "Calden harbor crane retrofit", "C-36", "Calden Port Authority", "E-105", "400,000"],
            ["P-422", "Esterly library annex", "C-31", "Town of Esterly", "E-101", "90,000"],
          ],
          { align: ["left", "left", "left", "left", "left", "right"] },
        ),
        p("**Assignments**"),
        table(
          ["ProjectID", "EmployeeID", "EmployeeName", "BudgetHours", "BillingRate ($)", "TasksAssigned"],
          [
            ["P-410", "E-112", "Dana Whitlock", "120", "185", "Design review; Site visits"],
            ["P-410", "E-127", "Omar Hadley", "80", "150", "Permit filings"],
            ["P-415", "E-112", "Dana Whitlock", "60", "210", "Design review"],
            ["P-415", "E-134", "Lena Marsh", "200", "140", "Drafting; Site visits; Permit filings"],
            ["P-422", "E-127", "Omar Hadley", "40", "165", "Site visits"],
          ],
          { align: ["left", "left", "left", "right", "right", "left"] },
        ),
      ),
      exhibit(
        "rules",
        "Email from Managing Partner",
        fields(
          ["From:", "Ingrid Vasquez, Managing Partner"],
          ["To:", "IT advisory team"],
          ["Sent:", "October 14, Year 2"],
          ["Subject:", "Business rules for the new billing database"],
        ),
        p("Here are the rules the new database has to follow."),
        ul(
          "Every project is for exactly one client, and a client can have many projects.",
          "Our engineers work on several projects at once, and every project has several engineers. We set budget hours and a billing rate for each employee on each project, so the same engineer can bill at different rates on different projects.",
          "Each employee reports to one manager, who is also an employee. I am the only person with no manager.",
          "Staff on port projects need a security clearance. We keep at most one clearance record for each employee, and only the security officer may see or change it.",
          "Tax IDs are unique to each employee, but they are confidential, so please use EmployeeID to identify employees everywhere.",
        ),
        p(
          "We have about 140 employees and 60 active projects, and the software vendor will host the system. I would like the data migrated by mid-December.",
        ),
        p("Ingrid"),
      ),
    ],
    body: [
      p(
        "Thistledown Engineering LLP, a consulting engineering firm, tracks staff assignments and billing rates in a spreadsheet. It is moving them into a relational database for a new time and billing system that goes live on January 1, Year 3. Your firm has been engaged to review the IT manager's draft design against the managing partner's business rules before the data is migrated.",
      ),
      p(
        "**Part 1.** Using the exhibits, select in column B the kind of key that each field or set of fields in column A is in the draft design. " +
          ANY_TIMES,
      ),
      grid("keys", [470, 345], [
        [head("Field or fields"), head("Kind of key")],
        [
          cell("ProjectID and EmployeeID in the Assignments table, taken together"),
          keyRole(
            "Composite primary key",
            "Neither field identifies a row alone: E-112 is assigned to both P-410 and P-415, and P-410 has two employees. The pair is unique, one row for each employee on each project, so together the two fields form a composite primary key. Each is also a foreign key on its own.",
          ),
        ],
        [
          cell("TaxID in the Employees table"),
          keyRole(
            "Alternate key",
            "TaxID is unique and never empty, so it could identify each employee: it is a candidate key. Because tax IDs are confidential, the firm chose EmployeeID as the primary key, which makes TaxID an alternate key, kept unique by its UNIQUE constraint.",
          ),
        ],
        [
          cell("ManagerID in the Employees table"),
          keyRole(
            "Foreign key",
            "ManagerID holds the EmployeeID of another row in the same table, so it is a foreign key that refers to its own table. It is not unique, because a manager has many reports, and it must allow NULL for the managing partner, who has no manager.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Select in column B the relationship, under the business rules, between the tables in column A. " + ANY_TIMES,
      ),
      grid("relationships", [470, 345], [
        [head("Tables"), head("Relationship")],
        [
          cell("Clients and Projects"),
          cardinality(
            "One-to-many",
            "Each project is for one client, and a client can have many projects: the Town of Esterly has P-410 and P-422. The relationship is one-to-many, with the foreign key, ClientID, on the many side, in Projects.",
          ),
        ],
        [
          cell("Projects and Employees, through staff assignments"),
          cardinality(
            "Many-to-many",
            "A project has several engineers and an engineer works on several projects (E-112 is on P-410 and P-415). The design resolves this many-to-many relationship with the Assignments junction table, which holds the facts about each pairing, its budget hours and billing rate.",
          ),
        ],
        [
          cell("Employees and EmployeeClearances"),
          cardinality(
            "One-to-one",
            "The primary key of EmployeeClearances, EmployeeID, is also a foreign key to Employees, so an employee can have at most one clearance row and each row belongs to one employee. The separate table lets the firm limit access to clearance data to the security officer.",
          ),
        ],
      ]),
      p(
        "**Part 3.** For each field in column A, select in column B whether it breaks a normal form in the draft design, and if so which one. " +
          ANY_TIMES,
      ),
      grid("normalization", [470, 345], [
        [head("Field"), head("Normalization")],
        [
          cell("TasksAssigned in the Assignments table"),
          normalForm(
            "Breaks first normal form: more than one value in the field",
            "The field holds lists such as 'Drafting; Site visits; Permit filings'. A field with several values breaks first normal form, whatever else is true of it; the tasks belong in a table with one row for each project, employee and task.",
          ),
        ],
        [
          cell("EmployeeName in the Assignments table"),
          normalForm(
            "Breaks second normal form: depends on part of the key",
            "EmployeeName depends on EmployeeID alone, which is only part of the composite key, so Dana Whitlock's name is repeated on each of her assignments. That partial dependency breaks second normal form; the name belongs only in Employees.",
          ),
        ],
        [
          cell("ClientName in the Projects table"),
          normalForm(
            "Breaks third normal form: depends on a non-key field",
            "Projects has a single-field key, so it cannot have a partial dependency. ClientName depends on ClientID, a non-key field, which is a transitive dependency and breaks third normal form: the Town of Esterly's name is stored on two project rows as well as in Clients. It should be kept only in Clients.",
          ),
        ],
        [
          cell("BillingRate in the Assignments table"),
          normalForm(
            "No problem: depends on the whole key and nothing else",
            "Rates are set for each employee on each project: E-112 bills $185 an hour on P-410 but $210 on P-415. BillingRate needs both parts of the key to determine it, so it belongs in Assignments, the table keyed by the pair.",
          ),
        ],
      ]),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-ISC-00013",
    title: "Data storage: warehouses, lakes, marts, schemas and the data life cycle",
    blueprint: "I-B",
    skill: "Application",
    reference: "/isc/data-management/data-management",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "plan",
        "Data Platform Plan",
        fields(
          ["To:", "Audit committee; Director of Internal Audit"],
          ["From:", "Chief Information Officer"],
          ["Date:", "August 4, Year 2"],
          ["Subject:", "Data platform plan (excerpt)"],
        ),
        p(
          "1. Our point-of-sale (POS) system and our web store record each sale in their own databases as it happens and update store inventory at once. They handle about 40,000 transactions on a busy day, and they will stay as they are.",
        ),
        p(
          "2. Each night an ETL job will load cleaned and integrated sales, inventory and customer data from the POS system, the web store, the ERP system and the CRM system into a new central repository, which will keep five years of history for company-wide reporting.",
        ),
        p(
          "3. The merchandising team has asked for a smaller repository of its own, holding only the sales and product data it uses, loaded from the central repository each morning so that its weekly reports run faster.",
        ),
        p(
          "4. Our data scientists want to keep raw web clickstream logs, product photos and recordings of customer service calls in their original formats, without deciding yet how each will be structured, for future machine learning work.",
        ),
        p("5. The estimated cost of the plan is $1.2 million over two years, which is within the approved capital budget."),
      ),
      exhibit(
        "schema",
        "Draft Sales Schema",
        p("**Corvane Outdoor Co.**\n**Central repository: draft sales schema**"),
        table(
          ["Table", "Columns", "Notes"],
          [
            ["SalesFact", "DateKey, StoreKey, ProductKey, CustomerKey, Quantity, NetSales, DiscountAmount", "One row for each line of each sale"],
            ["DimDate", "DateKey, CalendarDate, FiscalWeek, FiscalQuarter, FiscalYear", "The fiscal year has 52 weeks, in four quarters of 13 weeks"],
            ["DimStore", "StoreKey, StoreName, City, State, Region", ""],
            ["DimCustomer", "CustomerKey, LoyaltyTier, HomeState", ""],
            ["DimProduct", "ProductKey, SKU, ProductName, SubcategoryKey", "SubcategoryKey refers to DimSubcategory"],
            ["DimSubcategory", "SubcategoryKey, SubcategoryName, CategoryKey", "CategoryKey refers to DimCategory"],
            ["DimCategory", "CategoryKey, CategoryName, BuyerName", ""],
          ],
          { widths: [130, 330, null] },
        ),
        p(
          "Merchandising table **WeeklyStoreSales**: one row for each store for each fiscal week, with StoreKey, FiscalYear, FiscalWeek, NetSales and Transactions. The rows are summed from SalesFact before they are loaded.",
        ),
      ),
      exhibit(
        "records",
        "Records Management Notes",
        p("**Corvane Outdoor Co.**\n**Records management notes: sales data**"),
        ul(
          "(a) Each POS terminal refuses a sale whose SKU is not in the product master file.",
          "(b) Central repository tables are encrypted at rest and backed up each night.",
          "(c) Sales detail more than three years old is moved out of the central repository to low-cost long-term storage, where it is indexed by date and store, protected from change, and can be retrieved within two days.",
          "(d) Sales detail is securely deleted seven years after the end of the fiscal year it belongs to, and a certificate of destruction is filed.",
          "(e) Store managers view sales reports through a portal, and each view and download is logged.",
        ),
      ),
    ],
    body: [
      p(
        "Corvane Outdoor Co. sells camping and climbing gear through 85 stores and a web store. You are the data analytics specialist in Corvane's internal audit department, and the director of internal audit has asked you to review the chief information officer's data platform plan before the audit committee meets in September, Year 2.",
      ),
      p(
        "**Part 1.** Using the *Data Platform Plan* exhibit, select in column B the type of data storage that best fits each need in column A. " +
          ANY_TIMES,
      ),
      grid("storage", [470, 345], [
        [head("Need"), head("Type of storage")],
        [
          cell("Recording each sale and updating store inventory as it happens (paragraph 1)"),
          storage(
            "Operational database",
            "The POS and web store databases process many small transactions as they happen, which is online transaction processing. That is the job of an operational database, normalized so that each fact is updated in one place; large analytical queries belong elsewhere so they do not slow it down.",
          ),
        ],
        [
          cell("Five years of cleaned, integrated data from four systems for company-wide reporting (paragraph 2)"),
          storage(
            "Data warehouse",
            "A data warehouse is a central repository of structured data, integrated from many sources and cleaned before it is loaded, organized for reporting on history. ETL loads it in nightly batches, and users read it rather than edit it.",
          ),
        ],
        [
          cell("A smaller repository of only the data the merchandising team uses, loaded from the central repository (paragraph 3)"),
          storage(
            "Data mart",
            "A data mart is a subset of the warehouse focused on one function. Because it is loaded from the warehouse, its figures agree with company-wide reporting, and because it holds only what the team uses, its reports run faster.",
          ),
        ],
        [
          cell("Raw logs, photos and call recordings kept in their original formats for later exploration (paragraph 4)"),
          storage(
            "Data lake",
            "A data lake holds structured, semi-structured and unstructured data in its native format and applies structure only when the data is read. A warehouse would require the structure to be decided before loading, which the data scientists want to avoid.",
          ),
        ],
      ]),
      p("**Part 2.** Using the *Draft Sales Schema* exhibit, select the best answer to each question in column A."),
      grid("schema", [470, 345], [
        [head("Question"), head("Answer")],
        [
          cell("Which design does the draft sales schema use?"),
          pick(
            ["Star schema", "Snowflake schema", "Fully normalized transaction schema", "Flat file with no dimension tables"],
            "Snowflake schema",
            "The schema has a fact table of measurements surrounded by dimension tables, and the product dimension is normalized into sub-tables: DimProduct refers to DimSubcategory, which refers to DimCategory. Dimensions split into sub-tables make it a snowflake schema; in a star schema each dimension is one table joined directly to the fact table.",
          ),
        ],
        [
          cell("If DimProduct, DimSubcategory and DimCategory were combined into one product dimension table, what would be the main effect?"),
          pick(
            [
              "Less repeated data, but more joins in each query",
              "Faster queries with fewer joins, but category names repeated on many rows",
              "SalesFact could then record sales at a finer grain",
              "Each category name would then be stored in only one row",
            ],
            "Faster queries with fewer joins, but category names repeated on many rows",
            "Combining the three tables turns the snowflake into a star: a query by category needs one join instead of three, so it runs faster, but each subcategory and category name is repeated on every product row. The redundancy is acceptable because ETL loads the table and users do not edit it. The fact table's grain does not change.",
          ),
        ],
        [
          cell("Which analysis can the WeeklyStoreSales table support, joined to the dimension tables as needed, without going back to SalesFact?"),
          pick(
            [
              "Net sales by region for each fiscal quarter",
              "Net sales by product category for each fiscal week",
              "Net sales by store for each day",
              "Net sales by customer loyalty tier for each store",
            ],
            "Net sales by region for each fiscal quarter",
            "The table's grain is one store for one fiscal week. It can be summed to any coarser level: stores roll up to regions through DimStore, and each 13-week quarter of a fiscal year is made of whole weeks. It cannot be broken down below its grain, so it holds no product, day or customer detail; those analyses need SalesFact.",
          ),
        ],
      ]),
      p(
        "**Part 3.** Using the *Records Management Notes* exhibit, select in column B the stage of the data life cycle that each control in column A applies to. " +
          ANY_TIMES,
      ),
      grid("lifecycle", [470, 345], [
        [head("Control"), head("Stage of the data life cycle")],
        [
          cell("Note (a): POS terminals refuse a sale whose SKU is not in the product master file"),
          stage(
            "Creation or collection",
            "The check acts as the sale is first recorded. Input validation, authorization and data quality checks are the controls of the creation or collection stage, where errors are cheapest to stop.",
          ),
        ],
        [
          cell("Note (c): detail more than three years old is moved to long-term storage, indexed, protected and retrievable"),
          stage(
            "Archival",
            "Data no longer in active use but still required is archived: moved to long-term storage for its retention period, indexed so that it can be found, protected from change, and covered by tested retrieval procedures.",
          ),
        ],
        [
          cell("Note (d): detail is securely deleted after seven years and a certificate of destruction is filed"),
          stage(
            "Disposition",
            "Destroying data once its retention period ends is disposition. Its controls are secure deletion, documentation of the destruction and adherence to the retention schedule, since ordinary deletion often leaves data recoverable.",
          ),
        ],
      ]),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-ISC-00014",
    title: "Data integration: matching vendor payments from two systems",
    blueprint: "I-B",
    skill: "Analysis",
    reference: "/isc/data-management/data-management",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "request",
        "Email from Procurement Director",
        fields(
          ["From:", "Teresa Holm, Director of Procurement"],
          ["To:", "Financial analyst; cc: Internal audit"],
          ["Sent:", "January 5, Year 3"],
          ["Subject:", "Year 2 supplier spend, both companies"],
        ),
        p(
          "Now that Ashgrove has been part of the group for a full year, I want one list of what Calloway and Ashgrove together paid each supplier in Year 2. Every supplier we paid more than $2 million in total will be asked for a 3% volume rebate starting in Year 3.",
        ),
        p(
          "My first two meetings, with Pinecrest Packaging and Juniper Freight Lines, are on February 10. Internal audit will review the data before I use it. The board's purchasing committee meets on March 3.",
        ),
        p("Teresa"),
      ),
      exhibit(
        "summary",
        "Extract Control Summary",
        p("**Calloway Ridge Foods Inc.**\n**Year 2 vendor payments: extract control summary**\nPrepared by the financial analyst, January 12, Year 3"),
        table(
          ["Data set", "Extract date", "Records", "Total paid ($)"],
          [
            ["Calloway ERP payments, Year 2", "January 6, Year 3", "8,412", "41,250,000"],
            ["Ashgrove legacy AP payments, Year 2", "December 21, Year 2", "2,061", "9,690,000"],
            ["Combined data set", "January 12, Year 3", "10,450", "50,694,500"],
          ],
          { align: ["left", "left", "right", "right"] },
        ),
        p(
          "**Method.** The Ashgrove payments were joined to the vendor crosswalk with an inner join on the Ashgrove vendor code, given the Calloway vendor number found there, and appended to the Calloway payments.",
        ),
        p(
          "**Check registers.** Year 2 payments per each system's check register: Calloway, $41,250,000; Ashgrove, $9,870,000. Ashgrove's register shows one payment run after its extract was taken, on December 28, Year 2: 45 payments totaling $180,000, one of $40,000 to vendor A-077 and 44 totaling $140,000 to vendors in \"All other vendors.\"",
        ),
      ),
      exhibit(
        "vendors",
        "Payments by Vendor",
        p("**Calloway ERP: Year 2 payments by vendor (from the extract)**"),
        table(
          ["Vendor no.", "Vendor name", "Tax ID", "Payments", "Amount ($)"],
          [
            ["C-1001", "Pinecrest Packaging Ltd", "41-7720183", "190", "2,340,000"],
            ["C-1002", "Harlan Mills Flour Co.", "38-5512049", "210", "5,120,000"],
            ["C-1003", "Ostrow Cold Storage", "27-3304416", "96", "1,045,000"],
            ["C-1004", "Juniper Freight Lines", "52-6610978", "402", "1,780,000"],
            ["C-1005", "Velden Equipment Service", "84-4471320", "58", "640,000"],
            ["C-1008", "Lindqvist Dairy Cooperative", "61-2208839", "155", "2,960,000"],
            ["", "All other vendors (412)", "", "7,301", "27,365,000"],
            ["", "**Total**", "", "**8,412**", "**41,250,000**"],
          ],
          { align: ["left", "left", "left", "right", "right"] },
        ),
        p("**Ashgrove legacy AP: Year 2 payments by vendor (from the extract of December 21, Year 2)**"),
        table(
          ["Vendor code", "Vendor name", "Tax ID", "Payments", "Amount ($)"],
          [
            ["A-077", "PINECREST PACKAGING LIMITED", "41-7720183", "48", "610,000"],
            ["A-080", "Harlan Mills Flour Company", "38-5512049", "52", "1,450,000"],
            ["A-085", "Ostrow Cold Storage Inc.", "27-3304416", "24", "384,000"],
            ["A-091", "Juniper Freight", "52-6610978", "61", "296,000"],
            ["A-093", "Bramblewood Produce", "46-1187725", "14", "158,000"],
            ["A-097", "Kestrel Sanitation Services", "33-9045512", "9", "87,500"],
            ["A-102", "Lindqvist Dairy Co-op", "61-2208839", "36", "512,000"],
            ["", "All other vendors (318)", "", "1,817", "6,192,500"],
            ["", "**Total**", "", "**2,061**", "**9,690,000**"],
          ],
          { align: ["left", "left", "left", "right", "right"] },
        ),
      ),
      exhibit(
        "crosswalk",
        "Crosswalk and Profiling Notes",
        p("**Vendor crosswalk: every row for the vendors listed individually in the Payments by Vendor exhibit**"),
        table(
          ["Ashgrove vendor code", "Calloway vendor no."],
          [
            ["A-077", "C-1001"],
            ["A-080", "C-1002"],
            ["A-085", "C-1003"],
            ["A-091", "C-1005"],
            ["A-102", "C-1008"],
          ],
        ),
        p("Every Ashgrove vendor in \"All other vendors\" has a row in the crosswalk."),
        p("**Analyst's profiling notes**"),
        ul(
          "1. Ashgrove stores payment dates as DD/MM/YYYY; Calloway stores them as YYYY-MM-DD.",
          "2. Pinecrest Packaging is vendor C-1001, \"Pinecrest Packaging Ltd,\" in Calloway's ERP and vendor A-077, \"PINECREST PACKAGING LIMITED,\" in Ashgrove's system, with the same Tax ID in both.",
          "3. 17 of the 340 vendor records in Ashgrove's vendor file have a blank Tax ID.",
          "4. Ashgrove's vendor file still shows the address that Ostrow Cold Storage moved out of in Year 1.",
          "5. In Calloway's ERP, vendor class \"S\" means a services vendor; in Ashgrove's system, it means a supplies vendor.",
        ),
      ),
    ],
    body: [
      p(
        "Calloway Ridge Foods Inc., a food manufacturer, acquired Ashgrove Bakeries LLC on January 1, Year 2, and Ashgrove kept its own legacy accounts payable system through Year 2. A financial analyst has combined both companies' Year 2 vendor payments for the director of procurement. You are a senior in Calloway's internal audit department, asked to review the combined data set before it is used.",
      ),
      p(
        "**Part 1.** Using the exhibits, enter the amounts in column B. Enter whole dollars. If an amount is zero, enter a zero.",
      ),
      grid("amounts", [560, 255], [
        [head("Item"), head("Amount ($)")],
        [
          cell("The amount by which the combined data set's total falls short of the two companies' Year 2 payments per their check registers"),
          num(
            425500,
            "The check registers show $41,250,000 + $9,870,000 = $51,120,000 paid in Year 2. The combined data set totals $50,694,500, so it falls short by $51,120,000 - $50,694,500 = $425,500. Reconciling the integrated result to independent totals from each source is what shows that data was lost.",
          ),
        ],
        [
          cell("The part of that shortfall caused by Ashgrove vendors that have no row in the crosswalk"),
          num(
            245500,
            "The inner join keeps only Ashgrove payments whose vendor code is in the crosswalk. A-093, Bramblewood Produce ($158,000, 14 payments), and A-097, Kestrel Sanitation Services ($87,500, 9 payments), have no row, so $158,000 + $87,500 = $245,500 dropped out (8,412 + 2,061 - 23 = 10,450 records). The rest of the shortfall, $425,500 - $245,500 = $180,000, is the December 28 payment run made after the extract.",
          ),
        ],
        [
          cell("Total Year 2 payments to Pinecrest Packaging by both companies"),
          num(
            2990000,
            "Pinecrest is C-1001 at Calloway and A-077 at Ashgrove, with the same Tax ID. The extracts hold $2,340,000 + $610,000 = $2,950,000, and Ashgrove's December 28 run, which its extract missed, paid Pinecrest another $40,000: $2,950,000 + $40,000 = $2,990,000.",
          ),
        ],
        [
          cell("Total Year 2 payments to Juniper Freight Lines by both companies, once the crosswalk is corrected"),
          num(
            2076000,
            "The crosswalk maps A-091, Juniper Freight, to C-1005, Velden Equipment Service, but A-091's Tax ID, 52-6610978, is that of Juniper Freight Lines, C-1004. Corrected: $1,780,000 + $296,000 = $2,076,000; the December 28 run paid Juniper nothing. As built, the data set shows Juniper at $1,780,000 and Velden $296,000 too high, which would leave Juniper off the director's list of suppliers paid more than $2 million.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Column A lists differences between the two sources that the analyst found. Select in column B the integration challenge each one represents. " +
          ANY_TIMES,
      ),
      grid("challenges", [470, 345], [
        [head("Difference between the sources"), head("Integration challenge")],
        [
          cell("Payment dates are stored as DD/MM/YYYY in one system and YYYY-MM-DD in the other (note 1)"),
          challenge(
            "Format differences",
            "The same data, a payment date, is stored differently in the two systems. Unless Ashgrove's dates are converted, a payment dated 03/04 would be read as March 4 rather than 3 April, and payments could fall in the wrong month.",
          ),
        ],
        [
          cell("Pinecrest Packaging has a different vendor number and name spelling in each system (note 2)"),
          challenge(
            "Duplicate records",
            "One real supplier is recorded in two systems under different IDs and spellings. Unless the two records are linked, here through the crosswalk and the shared Tax ID, Pinecrest's spend is split in two and understated against the $2 million threshold.",
          ),
        ],
        [
          cell("Some Ashgrove vendor records have a blank Tax ID (note 3)"),
          challenge(
            "Data quality",
            "A required value is missing. Data quality problems are missing values, errors and out-of-date records; the 17 records without a Tax ID cannot be matched to Calloway's vendors by Tax ID, the most reliable key.",
          ),
        ],
        [
          cell("Ashgrove's vendor file shows an address that Ostrow Cold Storage no longer uses (note 4)"),
          challenge(
            "Data quality",
            "An out-of-date record is a data quality problem in the source. It does not change the spend totals, but the address should be corrected before the combined vendor list is used, for example to send rebate letters.",
          ),
        ],
        [
          cell("Ashgrove's extract was taken on December 21, Year 2, and Calloway's after the year ended"),
          challenge(
            "Timing",
            "The sources were captured at different moments, so their figures cannot agree for the full year: Ashgrove's extract misses the $180,000 December 28 payment run. Both extracts should be taken after Year 2 is closed.",
          ),
        ],
        [
          cell("Vendor class \"S\" means services in one system and supplies in the other (note 5)"),
          challenge(
            "Meaning",
            "The same code is defined differently in the two systems. Analysis by vendor class would mix services with supplies unless the codes are mapped to one definition first.",
          ),
        ],
      ]),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-ISC-00015",
    title: "Business process model: control points and capacity in a returns process",
    blueprint: "I-B",
    skill: "Analysis",
    reference: "/isc/data-management/business-process-models",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "model",
        "Process Model",
        p(
          "**Ferncliff Office Furniture Inc.**\n**Customer returns and credit memos: BPMN model, exported as a step table**\nThe customer is a separate pool; the other lanes are in Ferncliff's pool.",
        ),
        table(
          ["Step", "Lane", "Element", "Description", "Flows to"],
          [
            ["E1", "Customer", "Message start event", "The customer submits a return request through the customer portal, with the order number and the quantities to return.", "S1"],
            ["S1", "ERP system", "Activity", "Create a return authorization (RA) with the next number in sequence and the quantities requested.", "S2"],
            ["S2", "Warehouse", "Activity", "Receive and inspect the returned goods, and record the quantities received against the RA in the ERP system.", "S3"],
            ["S3", "Warehouse", "Activity", "Print a receiving report and place it in the warehouse file, by date. No flow leaves the warehouse file.", "S4"],
            ["S4", "Returns coordinator", "Activity", "Key the RA number and the quantities received, read from the ERP receipt screen, into the Returns Log spreadsheet, which the coordinator uses to track open returns.", "S5"],
            ["S5", "Customer service", "Activity", "Prepare the credit memo in the ERP system from the RA, using the quantities requested and the prices on the original invoice.", "G1"],
            ["G1", "ERP system", "Exclusive gateway", "Is the credit memo over $5,000?", "Yes: S6. No: S7."],
            ["S6", "Credit manager", "Activity", "Review the credit memo and approve or reject it in the ERP system. The ERP system will not post a memo over $5,000 until it is approved.", "Approved: S7. Rejected: S5."],
            ["S7", "Accounts receivable clerk", "Activity", "Post the credit memo to the customer's account.", "End event"],
            ["S8", "Accounts receivable clerk", "Activity", "Each morning, open the mail, list the customer checks received, and deposit them.", "Cash receipts process"],
            ["S9", "ERP system", "Activity", "Each week, list any gaps in the RA number sequence for the customer service supervisor, who investigates each gap.", "End event"],
          ],
          { widths: [50, 110, 105, null, 95] },
        ),
      ),
      exhibit(
        "metrics",
        "Process Metrics",
        p("**Ferncliff Office Furniture Inc.**\n**Returns process metrics, Year 2**"),
        table(
          ["Step", "Performed by", "Capacity (returns per working day)", "Touch time per return (minutes)"],
          [
            ["S1", "ERP system, automatically", "No limit", "0"],
            ["S2", "Two warehouse clerks", "60", "15"],
            ["S3", "The same warehouse clerks", "Included in S2", "2"],
            ["S4", "Returns coordinator", "150", "3"],
            ["S5", "Customer service team", "45", "8"],
            ["S6", "Credit manager", "12 memos (only memos over $5,000, about 20% of all memos, reach this step)", "5"],
            ["S7", "Accounts receivable clerk", "100", "2"],
          ],
          { widths: [50, 180, null, 150], align: ["left", "left", "left", "right"] },
        ),
        ul(
          "Average volume in Year 2: 38 returns per working day.",
          "Average cycle time from the arrival of the goods (S2) to posting (S7), for credit memos of $5,000 or less: 5 working days of 8 hours.",
          "The credit manager rejects about 30% of the memos she reviews, mostly because customer service left off the restocking fee.",
          "The capacities already allow for that rework: they count the returns, or memos, that each step can finish in a day after correcting and reviewing again the memos sent back from S6.",
        ),
      ),
      exhibit(
        "controller",
        "Email from Controller",
        fields(
          ["From:", "Paul Ekwueme, Controller"],
          ["To:", "Internal audit"],
          ["Sent:", "February 2, Year 3"],
          ["Subject:", "Returns process"],
        ),
        p(
          "Last quarter we found several credit memos for more units than came back. One customer was credited for 20 chairs when 12 were returned. Returns also rose 12% over Year 1, and customer service says it cannot keep up at peak times.",
        ),
        p(
          "Please read the process model and tell me where the process needs work and how much it can handle. The returns policy itself (30 days, 15% restocking fee) is not changing.",
        ),
        p("Paul"),
      ),
    ],
    body: [
      p(
        "Ferncliff Office Furniture Inc. sells office furniture to businesses. You are a member of Ferncliff's internal audit department, and the controller has asked you to investigate the model of the customer returns process for missing or weak controls and for improvements before the process is redesigned in Year 3.",
      ),
      p(
        "**Part 1.** For each element of the model in column A, select in column B what the *Process Model* exhibit and the other exhibits show about it. " +
          ANY_TIMES,
      ),
      grid("elements", [470, 345], [
        [head("Element of the model"), head("What the model shows")],
        [
          cell("S3: the printed receiving report placed in the warehouse file"),
          issue(
            "Document that no one uses",
            "No flow leaves the warehouse file, and the quantities received are already recorded in the ERP system at S2, so the printed copy serves no one. A document with no arrow leaving it is a candidate to stop producing.",
          ),
        ],
        [
          cell("S4: the returns coordinator's Returns Log"),
          issue(
            "Duplicate entry of data already in the system",
            "The coordinator keys the RA number and quantities received from the ERP screen into a spreadsheet, so the same data is entered twice. The second entry adds cost and a chance of error; the ERP system can report open returns itself.",
          ),
        ],
        [
          cell("S5: preparing the credit memo"),
          issue(
            "Missing control",
            "A credit should be matched to evidence that the goods came back. S5 uses the quantities the customer requested, and no flow carries the quantities received at S2 into S5, so a customer can be credited for goods never returned, as in the controller's example of 20 chairs credited and 12 returned. The ERP system should match each memo to the quantities received.",
          ),
        ],
        [
          cell("G1 and S6: the credit manager's approval of memos over $5,000"),
          issue(
            "Control point that needs no change",
            "An approval by someone outside customer service before a large credit posts, enforced by the ERP system, is a working control point. It authorizes the memo; it cannot replace the missing match to the goods received, which applies to every memo.",
          ),
        ],
        [
          cell("The flow from S6 back to S5 when a memo is rejected"),
          issue(
            "Rework loop",
            "An arrow back to an earlier step is rework: about 30% of the memos reviewed go back to customer service, mostly for a missing restocking fee. The fix is upstream, such as having the ERP system add the fee by rule, rather than more review.",
          ),
        ],
        [
          cell("S7 and S8: the accounts receivable clerk's activities"),
          issue(
            "Segregation of duties conflict",
            "Posting credit memos is recording, and handling customer checks is custody of cash. A clerk with both could take a customer's payment and hide the theft with a credit memo. The mail and deposits should move to someone outside accounts receivable.",
          ),
        ],
        [
          cell("S9: the weekly list of gaps in RA numbers"),
          issue(
            "Control point that needs no change",
            "A sequence check of system-assigned RA numbers, run by the ERP system every week, with each gap investigated by a supervisor who performs none of the steps, is a working detective control over the completeness of returns.",
          ),
        ],
      ]),
      p("**Part 2.** Using the *Process Metrics* exhibit, enter the amounts in column B."),
      ul(
        "Enter the number of returns as a whole number.",
        "Enter the percentage rounded to two decimal places: for 3.5%, enter 3.50.",
      ),
      grid("measures", [560, 255], [
        [head("Measure"), head("Amount")],
        [
          cell("The largest number of returns per working day that the process, as staffed, can take through to posting"),
          num(
            45,
            "A process can handle no more than its bottleneck, and these capacities already allow for rejected memos. Capacities: S2, 60; S4, 150; S5, 45; S7, 100. The credit manager can approve 12 memos a day, but only the 20% of memos over $5,000 reach her, which supports 12 ÷ 0.20 = 60 returns a day. The lowest is customer service, at 45. Taking 12 as the limit ignores that most memos skip S6.",
          ),
        ],
        [
          cell("Cycle time efficiency for a credit memo of $5,000 or less (%)"),
          num(
            1.25,
            "Touch time from S2 to S7, skipping S6: 15 + 2 + 3 + 8 + 2 = 30 minutes. Cycle time: 5 days × 8 hours × 60 minutes = 2,400 minutes. Efficiency: 30 ÷ 2,400 = 1.25%. Nearly all of the cycle is waiting, so removing waits, not working faster, would shorten it.",
            decimals(2),
          ),
        ],
      ]),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-ISC-00016",
    title: "ETL process: validation and reconciliation controls in a load specification",
    blueprint: "I-B",
    skill: "Application",
    reference: "/isc/data-management/data-management",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "source",
        "Source System Notes",
        p("**Pemberton Marine Supply Co.**\n**Source system notes for the sales warehouse (from the data dictionary)**"),
        table(
          ["Item", "Note"],
          [
            ["OrderLines table (ERP)", "About 410 million rows. Each line is identified by OrderID and LineNo together."],
            ["CreatedAt", "The date and time the line was created. It does not change when the line is later changed."],
            [
              "Changes to lines",
              "A line can be changed until it ships: quantities and prices are edited, and a cancelled line has its Quantity and NetAmount set to zero. The ERP keeps no last-changed date on the line, but change data capture is enabled on the database and records every insert, update and delete.",
            ],
            ["TransType", "S for a sale; R for a return. Return lines carry a negative Quantity and NetAmount."],
            ["Web store orders", "Order dates are stored as DD/MM/YYYY."],
            ["ERP daily control report", "The number of order lines created or changed each day, and their total NetAmount."],
            ["Load window", "11:00 p.m. to 3:00 a.m. A full extraction of OrderLines takes about 7 hours."],
          ],
          { widths: [190, null] },
        ),
      ),
      exhibit(
        "pilot",
        "Email from Controller",
        fields(
          ["From:", "Grace Okonjo, Controller"],
          ["To:", "Data engineering lead; cc: Internal audit"],
          ["Sent:", "February 18, Year 3"],
          ["Subject:", "Pilot of the nightly sales load"],
        ),
        p(
          "Three things from the February pilot. First, warehouse sales for the pilot period were $38,400 higher than the general ledger; the difference was order lines cancelled or reduced after the warehouse first loaded them. Second, returns of $12,900 never reached the warehouse at all.",
        ),
        p(
          "Third, on February 13 the job finished at 6:25 a.m., and the morning sales reports went out with only part of the previous day's data. One of the analysts also corrected 40 rows directly in the warehouse tables that week; the next load overwrote some of her corrections, and the ERP still shows the errors.",
        ),
        p("As the data owner, I need all of this fixed before go-live on April 1. Our warehouse licence renews in June."),
        p("Grace"),
      ),
      exhibit(
        "log",
        "Pilot Load Log",
        p("**Pemberton Marine Supply Co.**\n**Nightly sales load: pilot log (excerpt)**"),
        table(
          ["Night", "ERP control report: lines created or changed", "Lines extracted", "Lines rejected and deleted", "Lines loaded", "Staging check", "Job finished"],
          [
            ["Feb. 12", "18,420", "17,950", "64", "17,886", "Agrees", "2:40 a.m."],
            ["Feb. 13", "16,905", "16,511", "41", "16,470", "Agrees", "6:25 a.m."],
            ["Feb. 14", "17,733", "17,290", "52", "17,238", "Agrees", "2:55 a.m."],
          ],
          { align: ["left", "right", "right", "right", "right", "left", "left"] },
        ),
        ul(
          "The staging check compares the lines loaded with the lines left in the staging area after rejected lines are deleted.",
          "Every line rejected on these three nights was a return line (TransType R).",
        ),
      ),
    ],
    body: [
      p(
        "Pemberton Marine Supply Co. sells boating parts through its ERP system and a web store, and it is building a data warehouse for sales reporting, to go live on April 1, Year 3. The data engineering lead has drafted the control specification below for the nightly extract, transform and load (ETL) job. You are on Pemberton's internal audit staff, and you have been asked to review the draft against the exhibits before it is approved.",
      ),
      p(
        "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
      ),
      review(
        "spec",
        rfields(
          ["To:", "Data engineering team"],
          ["From:", "Data engineering lead"],
          ["Date:", "February 20, Year 3"],
          ["Subject:", "Nightly sales load: control specification (DRAFT)"],
        ),
        rp(
          "**1. Extraction.** ",
          segment(
            "extract",
            "Each night the job extracts the order lines whose CreatedAt is later than the start of the previous night's run.",
            [
              "Each night the job extracts the order lines added or changed since the previous run, as recorded by change data capture.",
              "Each night the job extracts every order line in the ERP database, so that no change can be missed.",
              "Each night the job extracts the order lines whose CreatedAt falls on the previous calendar day.",
            ],
            "Each night the job extracts the order lines added or changed since the previous run, as recorded by change data capture.",
            "Lines are changed and cancelled after they are created, and CreatedAt does not move when they are, so extracting by CreatedAt misses every change: the $38,400 of cancelled and reduced lines in the pilot. Change data capture reads the database's own record of inserts, updates and deletes, so it is incremental and complete. A full extraction would be complete, but it takes about 7 hours and the window is 4.",
          ),
          " The extracted lines are written to a staging area.",
        ),
        rp(
          "**2. Transformation and validation.** ",
          segment(
            "dates",
            "Web store dates, stored as DD/MM/YYYY, are converted to the warehouse's YYYY-MM-DD format before loading.",
            [
              "Web store dates are loaded as text, exactly as received, so that the source format is preserved.",
              "Web store dates are loaded unchanged, because DD/MM/YYYY and YYYY-MM-DD dates sort in the same order.",
            ],
            "original",
            "Standardizing formats is a core transform step. Loaded as received, a web store date of 03/04 would be read as March 4 rather than 3 April, and text in two formats cannot be compared or sorted as dates. The draft is right.",
          ),
          " ",
          segment(
            "negatives",
            "Any line whose Quantity or NetAmount is less than zero is rejected.",
            [
              "Any line whose Quantity or NetAmount is less than zero is rejected unless its TransType is R.",
              "Any line whose Quantity or NetAmount is less than zero is converted to a positive amount and loaded.",
              "Any line whose Quantity or NetAmount is zero or less is rejected.",
            ],
            "Any line whose Quantity or NetAmount is less than zero is rejected unless its TransType is R.",
            "Returns are lines with TransType R and negative amounts, so the rule as drafted rejects every return, which is why every line rejected in the pilot was a return. A validation rule must fit the source's conventions: negatives are valid for returns and invalid for sales. Making them positive would turn returns into sales, and rejecting zeros would also reject cancelled lines.",
          ),
          " ",
          segment(
            "duplicates",
            "A line with the same OrderID and LineNo as a line already in the warehouse replaces that line rather than being added as a second one.",
            [
              "A line with the same OrderID and LineNo as a line already in the warehouse is added as a second line, so that every version is kept.",
              "A line with the same OrderID and LineNo as a line already in the warehouse is rejected as a duplicate.",
            ],
            "original",
            "OrderID and LineNo together identify an order line. A changed line arrives again with the same key, and it must replace the earlier version: adding it would count the sale twice, and rejecting it would leave the old quantity and amount in the warehouse. The draft is right.",
          ),
        ),
        rp(
          "**3. Rejected lines.** ",
          segment(
            "rejects",
            "Lines that fail validation are deleted from the staging area so that they cannot reach the warehouse.",
            [
              "Lines that fail validation are written to an error table, reviewed each morning by the data steward, corrected in the source system, and loaded in a later run.",
              "Lines that fail validation are loaded into the warehouse with a flag, and analysts decide whether to use them.",
              "Lines that fail validation are deleted from the staging area, and the number deleted is reported each month.",
            ],
            "Lines that fail validation are written to an error table, reviewed each morning by the data steward, corrected in the source system, and loaded in a later run.",
            "Deleting rejected lines loses them for good: the deleted return lines are the $12,900 of returns missing from the warehouse. Rejected records go to an error table, each is reviewed and corrected at the source, and they are loaded again, so the load stays complete. Loading flagged lines puts unvalidated data in front of report users.",
          ),
        ),
        rp(
          "**4. Reconciliation.** ",
          segment(
            "reconcile",
            "After each load, the job compares the number of lines loaded with the number of lines left in the staging area.",
            [
              "After each load, the job compares the number of lines and the total NetAmount loaded, plus those in the error table, with the ERP's daily control report.",
              "After each load, the job compares the number of lines loaded with the number loaded the night before.",
              "After each load, the job compares the number of lines loaded with the number extracted, and their total with the previous month's daily average.",
            ],
            "After each load, the job compares the number of lines and the total NetAmount loaded, plus those in the error table, with the ERP's daily control report.",
            "The staging check agreed every night of the pilot although 394 to 470 lines a night were never extracted (18,420 created or changed against 17,950 extracted on February 12), because it compares the load with a copy of the same extract. Counts and control totals must be compared with figures produced independently from the source, here the ERP's daily control report, with rejected lines accounted for in the error table.",
          ),
          " ",
          segment(
            "late",
            "On nights when the job finishes after 6:00 a.m., the reconciliation is skipped so that the morning reports go out on time.",
            [
              "On nights when the job finishes after 6:00 a.m., the reconciliation is done the following weekend.",
              "On nights when the job finishes after 6:00 a.m., the reconciliation is replaced by a comparison with the previous night's totals.",
            ],
            "delete",
            "Skipping the reconciliation on a late night removes the control when a load is most likely to be incomplete: on February 13 the job finished at 6:25 a.m. and reports went out with part of the data. The next sentence already says what must happen, so this one should go. A weekend reconciliation comes after the reports have been used, and the previous night's totals say nothing about tonight's completeness.",
          ),
          " ",
          segment(
            "hold",
            "If the reconciliation shows a difference, or has not been completed, the day's warehouse reports are held until the data engineering lead and the controller, as data owner, clear it.",
            [
              "If the reconciliation shows a difference, the difference is noted in the job log and the reports are released as scheduled.",
              "If the reconciliation shows a difference, the job deletes the night's load and reruns it automatically until the totals agree.",
            ],
            "original",
            "Reports drawn from a load not shown to be complete should not be released. Holding them until the data owner clears the difference keeps incomplete data out of decisions. Noting the difference and releasing anyway leaves the control with no effect, and rerunning the same extraction would not find lines it never extracted. The draft is right.",
          ),
        ),
        rp(
          "**5. Access.** ",
          segment(
            "access",
            "Analysts who find an error in warehouse data may correct it directly in the warehouse tables so that the next morning's reports are right.",
            [
              "Analysts have read-only access to the warehouse; they report errors to the data steward, and corrections are made in the source system and flow through the next load.",
              "Analysts may correct errors directly in the warehouse tables if a second analyst reviews each change.",
              "Analysts may correct errors directly in the warehouse tables, provided that each correction is logged.",
            ],
            "Analysts have read-only access to the warehouse; they report errors to the data steward, and corrections are made in the source system and flow through the next load.",
            "A warehouse is loaded by a controlled process and is not edited by its users. Direct corrections make the warehouse disagree with the ERP, and the next load can overwrite them, as happened in the pilot. Correcting errors at the source keeps one version of the data, and read-only access enforces it; a review or a log of direct edits does neither.",
          ),
          " The ETL service account can read the ERP database and can write only to the staging area, the error table and the warehouse.",
        ),
      ),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-ISC-00017",
    title: "SQL: choosing the query that answers each audit question",
    blueprint: "I-B",
    skill: "Application",
    reference: "/isc/data-management/sql-joins-and-query-review",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "schema",
        "Database Schema",
        p("**Wrenfield Hotels Inc.**\n**Accounts payable database: tables and fields**"),
        table(
          ["Table and field", "Description"],
          [
            ["Vendors.VendorID", "Primary key."],
            ["Vendors.VendorName", "The vendor's legal name."],
            [
              "Vendors.TaxID",
              "The vendor's taxpayer identification number. It is NULL, or blank text (''), when a clerk saves a vendor without one.",
            ],
            ["Vendors.Status", "'Active' or 'Inactive'. Vendors are deactivated, never deleted."],
            ["Payments.PaymentID", "Primary key."],
            [
              "Payments.VendorID",
              "The vendor paid. Payments are loaded each night from the bank's file, and the database does not enforce this field as a foreign key to Vendors.",
            ],
            [
              "Payments.InvoiceNumber",
              "The vendor's invoice number, captured from the vendor's electronic invoice and stored in capital letters with no spaces. Different vendors' invoices can carry the same number.",
            ],
            ["Payments.FiscalYear", "The fiscal year of the payment: 1 for Year 1, 2 for Year 2."],
            ["Payments.Amount", "The amount paid, in whole dollars."],
          ],
          { widths: [190, null] },
        ),
        p("The database holds 1,140 vendors and 26,300 payments made in Year 1 and Year 2."),
      ),
      exhibit(
        "library",
        "Query Library",
        p("**Wrenfield Hotels Inc.**\n**Internal audit: accounts payable query library**"),
        p(
          "**Query A**\nSELECT v.VendorID, v.VendorName\nFROM Vendors AS v\nLEFT JOIN Payments AS p ON v.VendorID = p.VendorID\nWHERE p.FiscalYear = 2 AND p.PaymentID IS NULL",
        ),
        p(
          "**Query B**\nSELECT VendorID, InvoiceNumber, COUNT(\\*) AS TimesPaid\nFROM Payments\nGROUP BY VendorID, InvoiceNumber\nHAVING COUNT(\\*) > 1",
        ),
        p(
          "**Query C**\nSELECT p.PaymentID, p.VendorID, p.Amount\nFROM Payments AS p\nINNER JOIN Vendors AS v ON p.VendorID = v.VendorID\nWHERE v.VendorID IS NULL",
        ),
        p(
          "**Query D**\nSELECT VendorID, SUM(Amount) AS Total\nFROM Payments\nWHERE FiscalYear = 2\nGROUP BY VendorID\nHAVING SUM(Amount) > 250000",
        ),
        p("**Query E**\nSELECT VendorID, VendorName\nFROM Vendors\nWHERE TaxID = NULL OR TaxID = ''"),
        p(
          "**Query F**\nSELECT p.PaymentID, p.VendorID, p.Amount\nFROM Payments AS p\nLEFT JOIN Vendors AS v ON p.VendorID = v.VendorID\nWHERE v.VendorID IS NULL",
        ),
        p("**Query G**\nSELECT PaymentID, VendorID, Amount\nFROM Payments\nWHERE FiscalYear = 2 AND Amount > 250000"),
        p(
          "**Query H**\nSELECT v.VendorID, v.VendorName\nFROM Vendors AS v\nLEFT JOIN Payments AS p ON v.VendorID = p.VendorID AND p.FiscalYear = 2\nWHERE p.PaymentID IS NULL",
        ),
        p(
          "**Query I**\nSELECT p.PaymentID, v.VendorName, p.Amount\nFROM Payments AS p\nINNER JOIN Vendors AS v ON p.VendorID = v.VendorID\nWHERE p.FiscalYear = 2 AND v.Status = 'Inactive'",
        ),
        p(
          "**Query J**\nSELECT v.VendorID, COUNT(p.PaymentID) AS Year2Payments\nFROM Vendors AS v\nLEFT JOIN Payments AS p ON v.VendorID = p.VendorID AND p.FiscalYear = 2\nGROUP BY v.VendorID",
        ),
        p(
          "**Query K**\nSELECT v.VendorID, COUNT(\\*) AS Year2Payments\nFROM Vendors AS v\nLEFT JOIN Payments AS p ON v.VendorID = p.VendorID AND p.FiscalYear = 2\nGROUP BY v.VendorID",
        ),
      ),
    ],
    body: [
      p(
        "Wrenfield Hotels Inc. operates 14 hotels and pays about 1,100 vendors from one accounts payable database. You are a staff member in Wrenfield's internal audit department. For the Year 2 audit of purchasing and payables, the audit manager has listed the questions in column A and asked you to match each to a query in the department's query library before the queries are run.",
      ),
      p(
        "For each question in column A, select in column B the query in the *Query Library* exhibit that returns exactly the rows the question asks for, no more and no fewer. If no query in the library does, select None of the queries. " +
          ANY_TIMES,
      ),
      grid("queries", [520, 295], [
        [head("Audit question"), head("Query")],
        [
          cell("Which vendors in the vendor master file received no payment in Year 2?"),
          query(
            "Query H",
            "The left join keeps every vendor, and because FiscalYear = 2 sits in the ON clause, only Year 2 payments are matched. Vendors with none come back with a NULL PaymentID, and WHERE keeps exactly them. Query A puts the year test in WHERE, where it is unknown for the unmatched rows, so it returns nothing.",
          ),
        ],
        [
          cell("Which vendors were paid more than $250,000 in total in Year 2?"),
          query(
            "Query D",
            "WHERE keeps the Year 2 payments, GROUP BY makes one group for each vendor, and HAVING keeps the groups whose total exceeds $250,000. Query G tests each payment instead of each vendor's total, so it would miss a vendor paid $300,000 in three payments of $100,000.",
          ),
        ],
        [
          cell("Which individual Year 2 payments were for more than $250,000?"),
          query(
            "Query G",
            "This question is about single payments, so the condition belongs in WHERE, tested row by row, with the year. Query D answers a different question: which vendors' totals exceed $250,000.",
          ),
        ],
        [
          cell("Which payments, in any year, carry a VendorID that is not in the vendor master file?"),
          query(
            "Query F",
            "A left join from Payments keeps every payment, and a payment with no matching vendor has a NULL v.VendorID, which WHERE keeps. Because the database does not enforce the foreign key, such orphans can exist. Query C uses an inner join, which drops exactly the unmatched payments, so it can never return a row.",
          ),
        ],
        [
          cell("Which vendor invoices were paid more than once?"),
          query(
            "Query B",
            "Grouping by vendor and invoice number and keeping the groups with COUNT(\\*) > 1 lists every invoice paid more than once. Invoice numbers are captured electronically in one format, so exact matching is reliable here, and grouping by vendor as well keeps two vendors' invoices that share a number apart.",
          ),
        ],
        [
          cell("Which vendor records have no Tax ID, whether NULL or blank?"),
          query(
            "None of the queries",
            "Query E is the only candidate, and its first test, TaxID = NULL, is never true: any comparison with NULL is unknown. It returns the blank Tax IDs but none of the NULL ones. The test needs TaxID IS NULL OR TRIM(TaxID) = '', and no query in the library has it.",
          ),
        ],
        [
          cell("Which Year 2 payments went to vendors whose master record is now marked Inactive?"),
          query(
            "Query I",
            "The inner join attaches each payment's vendor record, and WHERE keeps the Year 2 payments whose vendor's Status is 'Inactive'. An inner join is right here: a payment with no vendor record has no status to test, and finding those is Query F's job.",
          ),
        ],
        [
          cell("How many Year 2 payments did each vendor in the master file receive, showing zero for vendors that received none?"),
          query(
            "Query J",
            "The left join keeps every vendor and matches only its Year 2 payments. COUNT(p.PaymentID) counts only matched payments, so a vendor with none shows 0. Query K uses COUNT(\\*), which counts the vendor's own row and shows 1 for a vendor with no payments.",
          ),
        ],
      ]),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-ISC-00018",
    title: "Data quality: completeness and accuracy exceptions in a payroll extract",
    blueprint: "I-B",
    skill: "Analysis",
    reference: "/isc/data-management/data-management",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "request",
        "Extract Transmittal",
        fields(
          ["From:", "Dmitri Lavelle, Payroll Manager"],
          ["To:", "Internal audit, data analytics"],
          ["Sent:", "January 8, Year 3"],
          ["Subject:", "December payroll extract"],
        ),
        p("Attached is the extract you asked for. I ran it from the payroll system with these parameters:"),
        ul("Pay dates: December 1 to December 31, Year 2", "Employee type: Hourly", "Employee status: Active"),
        p(
          "The file has one row for each employee, with that employee's December hours and gross pay: 211 rows, gross pay $1,479,050. The salaried payroll is in a separate file. Let me know if you need anything else.",
        ),
        p("Dmitri"),
      ),
      exhibit(
        "register",
        "Payroll Register Summary",
        p("**Merriton Castings Inc.**\n**Payroll register summary: hourly employees, December, Year 2**\nSystem control report, run by internal audit"),
        table(
          ["Measure", "December, Year 2"],
          [
            ["Hourly employees paid", "214"],
            ["Hours paid", "32,860"],
            ["Gross pay", "$1,486,250"],
          ],
          { align: ["left", "right"] },
        ),
        p(
          "**HR terminations report.** Hourly employees whose employment ended in December, Year 2: E-2031, E-2088, E-2145 and E-2172. Each received final pay on the December 31 pay date.",
        ),
      ),
      exhibit(
        "profile",
        "Profiling Results",
        p("**Merriton Castings Inc.**\n**December payroll extract: rows flagged by profiling, with follow-up**"),
        p(
          "Data dictionary rules: PayRate must be from $15.00 to $95.00. Department is required. HireDate must be a real date. Each employee appears once.",
        ),
        table(
          ["EmployeeID", "Department", "Status", "HireDate", "PayRate ($)", "Hours", "GrossPay ($)", "Follow-up"],
          [
            [
              "E-2114",
              "Machining",
              "Active",
              "03/14/Year 1",
              "62.00",
              "160",
              "9,920",
              "Pay rate change form no. 4471, signed by the plant manager on November 3, Year 2, approves a rate of $26.00 from November 1. The payroll clerk keyed 62.00.",
            ],
            ["E-2150", "", "Active", "06/02/Year 2", "24.50", "168", "4,116", "No department in the payroll record. HR confirms the employee works in Assembly."],
            ["E-2163", "Finishing", "Active", "11/31/Year 2", "22.00", "120", "2,640", "The payroll system accepted the date when the record was set up."],
            [
              "E-2178",
              "Shipping",
              "Active",
              "08/19/Year 1",
              "21.00",
              "160",
              "3,360",
              "The HR system shows Terminated, effective October 15, Year 2. The two systems are updated separately, and no source document has yet been examined to show which status is right.",
            ],
            ["E-2207", "Machining", "Active", "01/09/Year 2", "35.00", "160", "5,600", "Two identical rows. The payroll register lists this employee once."],
            ["E-2207", "Machining", "Active", "01/09/Year 2", "35.00", "160", "5,600", "See above."],
          ],
          { widths: [80, 80, 60, 90, 70, 55, 75, null], align: ["left", "left", "left", "left", "right", "right", "right", "left"] },
        ),
      ),
    ],
    body: [
      p(
        "Merriton Castings Inc. operates two foundries and pays its hourly employees twice a month. You are a member of the data analytics group in Merriton's internal audit department. Before the group tests December, Year 2, overtime and pay rates on the payroll manager's extract, you have been asked to evaluate whether the extract is complete and accurate.",
      ),
      p(
        "**Part 1.** Using the exhibits, enter the amounts in column B. Enter whole numbers. If an amount is zero, enter a zero.",
      ),
      grid("amounts", [560, 255], [
        [head("Item"), head("Amount")],
        [
          cell("Number of hourly employees paid in December, Year 2, who are missing from the extract"),
          num(
            4,
            "The extract has 211 rows, but E-2207 appears twice, so it covers 210 employees. The register shows 214 paid: 214 - 210 = 4, the four employees HR lists as terminated in December. The Status = Active parameter left them out although they received final pay. Using 211 rows gives 3, which misses the duplicate.",
          ),
        ],
        [
          cell("Gross pay ($) of the employees missing from the extract"),
          num(
            12800,
            "The extract's $1,479,050 counts E-2207's $5,600 twice, so its total for distinct employees is $1,479,050 - $5,600 = $1,473,450. The register shows $1,486,250: $1,486,250 - $1,473,450 = $12,800. Comparing $1,486,250 directly with $1,479,050 gives $7,200, which nets the duplicate against the missing pay.",
          ),
        ],
        [
          cell("Amount ($) by which E-2114 was overpaid for December because of the keying error"),
          num(
            5760,
            "E-2114 was paid $62.00 an hour against an approved rate of $26.00, a difference of $36.00 × 160 hours = $5,760.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each exception in column A, select in column B the data quality dimension that it fails. " + ANY_TIMES,
      ),
      grid("dimensions", [470, 345], [
        [head("Exception"), head("Data quality dimension")],
        [
          cell("E-2114: pay rate of $62.00"),
          dimension(
            "Accuracy",
            "$62.00 lies inside the valid range of $15.00 to $95.00, so a validity check accepts it, but it does not match the approved source document, which says $26.00. A value that passes every format and range rule and is still wrong fails accuracy, which only a comparison with the source can catch.",
          ),
        ],
        [
          cell("E-2150: no department"),
          dimension(
            "Completeness",
            "Department is a required field, and it is empty. A missing required value is a completeness failure; the value exists (Assembly) but was never recorded.",
          ),
        ],
        [
          cell("E-2163: hire date of November 31, Year 2"),
          dimension(
            "Validity",
            "November has 30 days, so 11/31 is not a real date and breaks the field's rule. Validity asks whether a value fits its required format, type and range; the system's failure to refuse it at setup is a missing edit check.",
          ),
        ],
        [
          cell("E-2178: Active in payroll, Terminated in HR"),
          dimension(
            "Consistency",
            "The same fact, the employee's status, disagrees between two systems. Until a source document shows which is right, the finding is one of consistency. It needs prompt follow-up, because an employee terminated in October was paid for 160 hours in December.",
          ),
        ],
        [
          cell("E-2207: two identical rows"),
          dimension(
            "Uniqueness",
            "One employee's December pay is recorded twice in the extract, while the register lists it once. Each real-world item should be recorded only once; the duplicate overstates the extract's gross pay by $5,600.",
          ),
        ],
        [
          cell("The four terminated employees left out of the extract"),
          dimension(
            "Completeness",
            "Records that belong in the population are missing: the four employees received December pay, but the Status = Active parameter excluded them. Agreeing the extract's count and total to the register found them.",
          ),
        ],
      ]),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-ISC-00019",
    title: "ERP modules and connected systems: EDI and blockchain interface controls",
    blueprint: "I-A-2",
    skill: "Application",
    reference: "/isc/information-systems/enterprise-and-accounting-information-systems",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "landscape",
        "System Landscape Summary",
        p("**Marlowe Kitchen Appliances Inc.**\n**System landscape summary, Year 2**\nPrepared by the IT director"),
        ul(
          "**ERP suite.** One integrated suite with a shared database. Modules in use: financial accounting, management accounting, human resources, procurement, sales and distribution, production planning, and treasury. About 1,100 users; the vendor hosts the suite in two data centers.",
          "**Retail customers.** Three big-box retailers send purchase orders to Marlowe, and receive its invoices, by electronic data interchange (EDI) in a standard format, through a value-added network (VAN) that stores and forwards each party's documents. The ERP system turns each incoming purchase order into a sales order without anyone keying it.",
          "**Compressor supply.** Marlowe belongs to a permissioned blockchain operated with its main compressor supplier and two ocean carriers. Shipment events are recorded on the shared ledger, and a smart contract releases payment to the supplier from Marlowe's escrow account when a carrier records delivery. Delivery events reach the ERP system through an interface, which creates the goods receipts.",
          "**Bank.** The bank sends a statement file each morning, which the ERP system imports.",
        ),
      ),
      exhibit(
        "issues",
        "Interface Issues Log",
        p("**Marlowe Kitchen Appliances Inc.**\n**Interface issues log, Year 2 (excerpt)**"),
        table(
          ["No.", "Issue"],
          [
            [
              "1",
              "Hollis Home Stores disputed a $214,000 order received under its EDI identifier, saying its buyer never sent it. Nothing in writing sets out each party's responsibilities, including who bears the loss on an order sent under a partner's identifier.",
            ],
            [
              "2",
              "An EDI order priced a blender at $41 a unit against a list price of $56. The ERP system turned it into a sales order, and the goods shipped before anyone noticed.",
            ],
            [
              "3",
              "Retailers have no way to know whether Marlowe received their purchase orders, so their buyers often send an order again, and some orders were filled twice.",
            ],
            [
              "4",
              "On May 9, the VAN's log showed 312 documents delivered to Marlowe's mailbox, but the ERP system created only 309 sales orders. No one noticed until September.",
            ],
            [
              "5",
              "A treasury analyst who moved to marketing in June still held the device storing the key that signs Marlowe's blockchain transactions.",
            ],
            [
              "6",
              "At year end, goods receipts for compressors in the ERP system totaled 18,400 units, while the blockchain recorded 18,950 units delivered to Marlowe.",
            ],
          ],
          { widths: [50, null] },
        ),
      ),
    ],
    body: [
      p(
        "Marlowe Kitchen Appliances Inc. manufactures small kitchen appliances and sells them mostly through large retailers. You are a senior in Marlowe's internal audit department, documenting how its enterprise resource planning (ERP) system and the systems connected to it handle transactions, as part of the Year 3 risk assessment.",
      ),
      p(
        "**Part 1.** Select in column B the ERP module in which each activity in column A is carried out. " + ANY_TIMES,
      ),
      grid("modules", [470, 345], [
        [head("Activity"), head("ERP module")],
        [
          cell("A retailer's EDI purchase order becomes an order with prices, reserved inventory and a ship date"),
          erpModule(
            "Sales and distribution",
            "Sales orders, pricing, shipping, billing and customer records belong to the sales and distribution module. Because the suite is integrated, the order then flows on to receivables, inventory and the general ledger without being keyed again.",
          ),
        ],
        [
          cell("Planners use the bill of materials for a new stand mixer to schedule next month's production runs"),
          erpModule(
            "Production planning",
            "Bills of materials, production scheduling and capacity planning are the production planning module's functions. Cost accounting for the runs would draw on management accounting, but the scheduling itself is production planning.",
          ),
        ],
        [
          cell("A buyer turns approved requisitions for compressors into purchase orders"),
          erpModule(
            "Procurement",
            "Requisitions, purchase orders, vendor management and receiving are procurement functions. Financial accounting records the payable later, when the vendor's invoice is matched and approved.",
          ),
        ],
        [
          cell("The morning bank statement file is matched to recorded cash, and next week's cash position is forecast"),
          erpModule(
            "Treasury",
            "Cash management, bank reconciliation, forecasting and investments are treasury functions. The general ledger is updated in financial accounting, but matching bank activity and positioning cash happen in treasury.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each issue in the *Interface Issues Log* exhibit, select in column B the control that best addresses it. " + ANY_TIMES,
      ),
      grid("controls", [470, 345], [
        [head("Issue"), head("Control")],
        [
          cell("Issue 1: the disputed order sent under Hollis Home Stores' identifier"),
          interfaceControl(
            "Trading partner agreement",
            "With EDI, no one signs each order, so the parties agree in advance, in a trading partner agreement, on each one's responsibilities, including what binds them and who bears the loss from an order sent under a partner's identifier. The log says nothing in writing covers this.",
          ),
        ],
        [
          cell("Issue 2: the order accepted at a price below the price list"),
          interfaceControl(
            "Edit check against the customer master file and price list",
            "Documents that arrive by EDI are processed without review, so the receiving system checks each one against its master data and approved prices, and holds exceptions for review before a sales order is created.",
          ),
        ],
        [
          cell("Issue 3: retailers resending orders because they cannot tell whether Marlowe received them"),
          interfaceControl(
            "Functional acknowledgment of each transmission",
            "An acknowledgment sent back for each transmission tells the sender that the document arrived, so buyers stop resending orders, and a missing acknowledgment shows the sender which documents to follow up.",
          ),
        ],
        [
          cell("Issue 4: 312 documents delivered but 309 sales orders created"),
          interfaceControl(
            "Comparison of record counts and control totals on both sides",
            "Comparing the count and value of documents the VAN delivered with the sales orders the ERP system created, every day, shows at once that documents were lost between the two. Without it, three orders went unnoticed for four months.",
          ),
        ],
        [
          cell("Issue 5: the signing key still held by an analyst who changed jobs"),
          interfaceControl(
            "Restricted custody of the private keys",
            "Whoever holds the private key can authorize transactions on the blockchain, including payments from the escrow account, and nothing on the chain can reverse them. Custody of the keys must be limited to authorized people and changed when their roles change.",
          ),
        ],
        [
          cell("Issue 6: 18,400 units received in the ERP system against 18,950 delivered on the blockchain"),
          interfaceControl(
            "Reconciliation of blockchain records to the ERP records",
            "The blockchain does not replace Marlowe's own books, and the interface that turns delivery events into goods receipts can drop events. Reconciling the ERP system's receipts to the shared ledger finds the 18,950 - 18,400 = 550 units, already paid for by the smart contract, that are missing from inventory and payables.",
          ),
        ],
      ]),
    ],
  },

  {
    kind: "tbs",
    id: "TBS-ISC-00020",
    title: "Database controls: integrity constraints, access and backups",
    blueprint: "I-B",
    skill: "Application",
    reference: "/isc/data-management/relational-databases",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "schema",
        "Table Definitions",
        p("**Granbury Tile Distributors Inc.**\n**Accounts payable database: table definitions (excerpt)**"),
        p("CREATE TABLE Vendors (\nVendorID INTEGER PRIMARY KEY,\nVendorName VARCHAR(60) NOT NULL,\nTaxID CHAR(10) UNIQUE,\nInactiveDate DATE\n);"),
        p(
          "CREATE TABLE Invoices (\nInvoiceID INTEGER PRIMARY KEY,\nVendorID INTEGER NOT NULL REFERENCES Vendors (VendorID) ON DELETE CASCADE,\nInvoiceDate DATE NOT NULL DEFAULT CURRENT_DATE,\nAmount DECIMAL(12,2) NOT NULL CHECK (Amount > 0)\n);",
        ),
        p(
          "CREATE TABLE Payments (\nPaymentID INTEGER PRIMARY KEY,\nInvoiceID INTEGER NOT NULL REFERENCES Invoices (InvoiceID),\nPaymentDate DATE NOT NULL,\nAmount DECIMAL(12,2) NOT NULL CHECK (Amount > 0)\n);",
        ),
        p(
          "Data dictionary: InvoiceDate is the date printed on the vendor's invoice, which decides the period the expense belongs to. InactiveDate is set when a vendor is no longer used.",
        ),
      ),
      exhibit(
        "tests",
        "Constraint Status and Data Tests",
        p("**Granbury Tile Distributors Inc.**\n**Accounts payable database: constraint status and data tests at December 31, Year 2**"),
        table(
          ["Test", "Result"],
          [
            [
              "Constraint status listing",
              "All PRIMARY KEY, UNIQUE, NOT NULL and CHECK constraints are enabled, and so is the foreign key on Invoices.VendorID. The foreign key on Payments.InvoiceID was disabled on March 8, Year 2, for the data migration and has not been re-enabled.",
            ],
            ["Duplicate primary key values in each table (GROUP BY the key, HAVING COUNT(\\*) > 1)", "None"],
            ["Payments whose InvoiceID matches no invoice (left join, IS NULL)", "6 payments, $48,300"],
            ["Vendors with a NULL TaxID", "41 of 1,206 vendors"],
            ["Invoices or payments with an amount of zero or less", "None"],
            [
              "Sample of 40 Year 2 invoices: InvoiceDate compared with the date printed on the vendor's invoice",
              "34 agree. In the other 6, InvoiceDate is the date the invoice was keyed, 2 to 9 days after the printed date; 2 of them, printed in December, Year 2, were keyed in January, Year 3.",
            ],
          ],
          { widths: [300, null] },
        ),
      ),
      exhibit(
        "access",
        "Access and Operations Notes",
        p("**Granbury Tile Distributors Inc.**\n**Accounts payable database: access and operations (from inquiry of the IT manager and inspection of settings)**"),
        ul(
          "AP clerks and the AP supervisor have no database logins. They work only through the AP application, whose service account reads and writes the tables.",
          "Two database administrators (DBAs) have full rights to every table, including direct UPDATE and DELETE.",
          "A developer was given full rights in production for the March migration. The rights have not been removed.",
          "Database audit logging records every statement run by the DBAs and the developer, and the log is kept for one year. No one reviews it; the IT manager says it is consulted when something goes wrong.",
          "The nightly import from the procurement portal inserts invoices directly into the Invoices table and does not pass through the AP application's edit checks.",
          "Backups: a full backup each night and a transaction log backup every 15 minutes, copied to a second region. The backup job reported success every night in Year 2. The last test restore was performed in October, Year 1.",
        ),
      ),
    ],
    body: [
      p(
        "Granbury Tile Distributors Inc. imports and distributes ceramic and stone tile. You are a senior in Granbury's internal audit department. A staff auditor has drafted the memo below on the controls over the accounts payable database at December 31, Year 2, and you are reviewing it against the audit evidence in the exhibits.",
      ),
      p(
        "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
      ),
      review(
        "memo",
        rfields(
          ["To:", "Audit file, accounts payable database"],
          ["From:", "Staff auditor"],
          ["Date:", "January 20, Year 3"],
          ["Subject:", "Database controls over the accounts payable database (DRAFT)"],
        ),
        rp(
          "We examined the table definitions, the constraint status listing and the results of our data tests for the accounts payable database at December 31, Year 2, and the access, logging and backup arrangements described by the IT manager.",
        ),
        rp(
          "**Integrity rules.** ",
          segment(
            "entity",
            "Every table has a declared primary key, and our test found no duplicate key values, so each vendor, invoice and payment can be identified without ambiguity.",
            [
              "Every table has a declared primary key, but a primary key does not refuse duplicate values, so duplicates must be tested each month.",
              "Every table has a declared primary key, which also ensures that every payment refers to an existing invoice.",
            ],
            "original",
            "A declared primary key must be unique and never NULL, and the duplicate test confirms the rule holds in the data: entity integrity is applied. A primary key does refuse duplicates, and it says nothing about whether a foreign key matches a parent row. The draft is right.",
          ),
          " ",
          segment(
            "referential",
            "Payments.InvoiceID is declared a foreign key to Invoices, so every payment is tied to a recorded invoice.",
            [
              "Payments.InvoiceID is declared a foreign key to Invoices, but the constraint has been disabled since March 8, Year 2, and 6 payments totaling $48,300 have no matching invoice.",
              "Payments.InvoiceID is not declared a foreign key, so payments cannot be tied to invoices.",
              "Payments.InvoiceID is declared a foreign key to Invoices; the 6 payments totaling $48,300 with no matching invoice are a timing matter that needs no follow-up.",
            ],
            "Payments.InvoiceID is declared a foreign key to Invoices, but the constraint has been disabled since March 8, Year 2, and 6 payments totaling $48,300 have no matching invoice.",
            "Declared is not the same as enforced. The constraint was disabled for the March migration and never re-enabled, and the orphan test found 6 payments, $48,300, with no invoice, which shows the rule was not applied. The payments need investigation and the constraint re-enabling. The key is declared, so the second revision is wrong, and payments with no invoice always need follow-up.",
          ),
          " ",
          segment(
            "unique",
            "Vendors.TaxID is declared UNIQUE, so no supplier can be set up twice.",
            [
              "Vendors.TaxID is declared UNIQUE but allows NULL, and 41 vendors have no Tax ID, so a supplier set up without one could be set up twice; TaxID should also be declared NOT NULL.",
              "Vendors.TaxID is declared UNIQUE, and it should replace VendorID as the primary key of Vendors.",
              "Vendors.TaxID is indexed, and an index keeps its values unique, so no supplier can be set up twice.",
            ],
            "Vendors.TaxID is declared UNIQUE but allows NULL, and 41 vendors have no Tax ID, so a supplier set up without one could be set up twice; TaxID should also be declared NOT NULL.",
            "A UNIQUE field may hold NULL, and in most databases any number of rows may do so, because two unknowns are not treated as equal. A supplier entered a second time without its Tax ID passes the constraint, and 41 vendors already have none. NOT NULL, with a format check, closes the gap. A Tax ID makes a poor primary key, since it can change and is confidential, and a plain index enforces nothing.",
          ),
          " ",
          segment(
            "cascade",
            "The ON DELETE CASCADE rule on Invoices.VendorID keeps the tables consistent if a vendor is deleted, and we consider it appropriate.",
            [
              "The ON DELETE CASCADE rule on Invoices.VendorID would delete a vendor's invoices, and their history, if the vendor were deleted; the rule should be RESTRICT, with vendors no longer used marked by InactiveDate.",
              "The ON DELETE CASCADE rule on Invoices.VendorID should be changed to SET NULL, so that a deleted vendor's invoices are kept.",
              "The ON DELETE CASCADE rule on Invoices.VendorID is appropriate because vendors no longer used are marked by InactiveDate.",
            ],
            "The ON DELETE CASCADE rule on Invoices.VendorID would delete a vendor's invoices, and their history, if the vendor were deleted; the rule should be RESTRICT, with vendors no longer used marked by InactiveDate.",
            "CASCADE lets one delete of a vendor erase all of its invoices and the audit trail with them. For financial records the safe rule is RESTRICT: a vendor with history is deactivated, here through InactiveDate, never deleted. SET NULL would fail anyway, because Invoices.VendorID is NOT NULL, and it would leave invoices with no vendor.",
          ),
          " ",
          segment(
            "default",
            "Because InvoiceDate is NOT NULL with a default of the current date, every invoice is recorded in the correct period.",
            [
              "Because InvoiceDate defaults to the date an invoice is keyed, an invoice keyed without a date takes the date it is keyed; 6 of the 40 invoices sampled were dated this way, 2 of them in the wrong year, so the default should be removed and a missing date refused.",
              "Because InvoiceDate is NOT NULL, every invoice has a date, and the 6 sample differences are timing differences that need no action.",
              "Because InvoiceDate is NOT NULL with a default, our test found no missing invoice dates, which confirms that the dates are accurate.",
            ],
            "Because InvoiceDate defaults to the date an invoice is keyed, an invoice keyed without a date takes the date it is keyed; 6 of the 40 invoices sampled were dated this way, 2 of them in the wrong year, so the default should be removed and a missing date refused.",
            "A default supplies a value nobody entered, and it looks just like one somebody did. The dictionary defines InvoiceDate as the printed date, but the default fills in the keying date, so December invoices keyed in January move into Year 3, as 2 sampled invoices did. Without the default, NOT NULL would refuse an undated invoice and make the clerk enter the printed date. A test for missing dates finds nothing, because nothing is missing.",
          ),
          " The CHECK constraints on Invoices and Payments refuse amounts of zero or less, and our test found none. ",
          segment(
            "check",
            "Because the AP application already checks every amount, we recommend dropping the CHECK constraints to speed up the nightly import.",
            [
              "Because the AP application already checks every amount, we recommend disabling the CHECK constraints during the nightly import only.",
              "Because the AP application already checks every amount, we recommend replacing the CHECK constraints with a monthly query for amounts of zero or less.",
            ],
            "delete",
            "The nightly import inserts invoices directly into the table without passing through the application's edit checks, so the CHECK constraint is the only thing that refuses a zero or negative amount from that source. The constraint should stay, and the recommendation should be removed. Disabling it during the import removes it where it is needed most, and a monthly query only detects what the constraint now prevents.",
          ),
        ),
        rp(
          "**Access.** ",
          segment(
            "clerks",
            "AP clerks and the AP supervisor have no database logins and reach the tables only through the AP application.",
            [
              "AP clerks and the AP supervisor have direct database logins, which is acceptable because the application logs their work.",
              "AP clerks and the AP supervisor reach the tables only through the AP application, so no one can change the tables directly.",
            ],
            "original",
            "Users who work only through the application are subject to its edit checks and role-based permissions, which is the intended design, and the draft states the facts correctly. The second revision overstates the control: the DBAs, the developer and the nightly import all change the tables directly.",
          ),
          " ",
          segment(
            "privileged",
            "Two DBAs and a developer have full rights in production; this is acceptable because every statement they run is recorded in the database audit log.",
            [
              "Two DBAs and a developer have full rights in production; the developer's rights, granted for the March migration, should be removed, and someone independent of the DBAs should review the audit log of their statements regularly, since no one reviews it now.",
              "Two DBAs and a developer have full rights in production; this is acceptable because the audit log is kept for one year.",
              "Two DBAs and a developer have full rights in production; all three should lose them, and changes to the database should be made only by the AP clerks.",
            ],
            "Two DBAs and a developer have full rights in production; the developer's rights, granted for the March migration, should be removed, and someone independent of the DBAs should review the audit log of their statements regularly, since no one reviews it now.",
            "A log that no one reviews detects nothing, so it cannot justify broad direct access. The developer's production rights were meant to be temporary and should have been removed after the migration. DBAs need direct rights to run the database, so the control over them is a regular, independent review of their logged activity. Keeping the log longer does not help, and AP clerks cannot administer a database.",
          ),
        ),
        rp(
          "**Backups.** ",
          segment(
            "backups",
            "The backup job reported success every night in Year 2, which shows that the database can be restored if it is lost.",
            [
              "Backups are taken nightly, with transaction log backups every 15 minutes, but the last test restore was in October, Year 1; a successful backup job does not show that a backup can be restored, so a restore should be tested now and on a regular schedule.",
              "The backup job reported success every night in Year 2, and copies are kept in a second region, so restore testing is not needed.",
              "Backups are taken nightly, so up to a full day of data could be lost if the database failed.",
            ],
            "Backups are taken nightly, with transaction log backups every 15 minutes, but the last test restore was in October, Year 1; a successful backup job does not show that a backup can be restored, so a restore should be tested now and on a regular schedule.",
            "A job that reports success shows that a file was written, not that the database can be rebuilt from it; only a test restore shows that, and the last one was more than a year before year end. Copies in a second region protect against losing a site, not against unusable backups. With log backups every 15 minutes, the exposure is about 15 minutes of data, not a day.",
          ),
        ),
      ),
    ],
  },
];
