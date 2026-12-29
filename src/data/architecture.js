// A step is [short label, explanation]. Keep sequences in processing order.
export const sentinelFlows = [
  {
    title: 'System Architecture',
    steps: [
      ['Dashboard', 'The React client submits jobs and reads progress, run history and incidents from a single gateway.'],
      ['Spring Boot', 'The Java gateway manages identity, workspace access and incident history in its own MySQL store.'],
      ['FastAPI', 'The Python service handles source data, validation rules and job state. It sends incident events back to the gateway.'],
      ['Redis', 'Redis queues background work so an HTTP request can return a job ID before the pipeline finishes.'],
      ['Celery', 'Workers process data in chunks and checkpoint progress for recovery.'],
      ['MySQL', 'A separate engineering store holds run evidence, rejected rows and accepted warehouse data.'],
    ],
  },
  {
    title: 'ETL Pipeline',
    steps: [
      ['Data source', 'Start with a UTF-8 CSV upload or a configured database source.'],
      ['Ingestion', 'Read bounded chunks and normalize incoming fields before row validation.'],
      ['Schema validation', 'Check the expected columns and compare the structure with earlier snapshots.'],
      ['Quality checks', 'Evaluate row constraints and record each failure reason.'],
      ['Transform data', 'Stage normalized rows and separate accepted records from quarantined ones.'],
      ['MySQL', 'Load valid rows, persist checkpoints and reconcile counts so retries avoid duplicate inserts.'],
      ['Monitoring', 'The dashboard shows run status, rejected rows, quality trends and open incidents.'],
    ],
  },
  {
    title: 'Data Quality Validation',
    steps: [
      ['Schema drift', 'Compare snapshots to surface added, missing or changed fields.'],
      ['Missing values', 'Check required columns and record null counts for each field.'],
      ['Duplicates', 'Check identifiers for uniqueness within the incoming data.'],
      ['Data types', 'Validate dates, numeric fields and allowed values against the dataset contract.'],
      ['Anomalies', 'Compare observations with historical baselines and flag unusual changes for review.'],
      ['Evidence', 'Keep failed rows and their reasons for inspection. Multiple failures on one row count once in the quality score.'],
    ],
  },
  {
    title: 'AI Investigation',
    steps: [
      ['Pipeline failure', 'A failed run or quality breach produces an event with the affected run ID.'],
      ['Incident creation', 'Spring Boot records the incident and its timeline, filtering duplicate events.'],
      ['Log analysis', 'LangGraph calls scoped MCP tools to collect log and run evidence for the incident.'],
      ['Context retrieval', 'Retrieve relevant troubleshooting runbooks and past incidents for context.'],
      ['LangGraph analysis', 'Combine the evidence and retrieved steps. The offline path works with local diagnostics. Gemini is optional.'],
      ['Recommendations', 'Draft corrective actions for human review. Approval records a decision and never executes repairs.'],
    ],
  },
]

export const dermaFlows = [
  {
    title: 'ML Pipeline',
    steps: [
      ['Image', 'Start with a dermoscopic image from the research dataset.'],
      ['OpenCV', 'DullRazor reduces hair artifacts and CLAHE adjusts local contrast.'],
      ['CNN + ViT', 'The research ensemble combines EfficientNet-B0, ConvNeXt-Tiny and DeiT-Tiny.'],
      ['Calibration', 'Temperature Scaling adjusts model confidence after training.'],
      ['Prediction', 'Compare model scores across seven HAM10000 classes.'],
      ['Grad-CAM', 'Overlay a heatmap to show which regions influenced the model score.'],
    ],
  },
  {
    title: 'LLM Assistant',
    steps: [
      ['Question', 'A user asks about the output in the research interface.'],
      ['Spring Boot', 'The API routes the conversation to the Python chatbot service.'],
      ['LLM service', 'The service uses the supplied context to generate a plain-language explanation.'],
      ['Response', 'Return the explanation with the academic limitations of the model.'],
    ],
  },
  {
    title: 'Microservices',
    steps: [
      ['Web client', 'The client uploads an image and requests a prediction.'],
      ['Spring Boot', 'Coordinate requests and persist prediction history through JPA.'],
      ['FastAPI', 'Validate the input and run Python preprocessing.'],
      ['PyTorch', 'Run inference with the available model weights and return class scores and a heatmap.'],
    ],
  },
]

export const tradeFlows = [
  {
    title: 'System Flow',
    steps: [
      ['React', 'The marketplace presents listings, search filters and trade requests.'],
      ['Spring Boot', 'REST controllers handle requests for products, trades and accounts.'],
      ['Spring Security', 'JWT authentication and role checks restrict user and administrator actions.'],
      ['Service layer', 'Validate ownership, balances and trade state before changing a listing.'],
      ['JPA / Hibernate', 'Map users, products and trades to relational tables.'],
      ['MySQL', 'Use the MySQL connector for persistence, with TiDB as the MySQL-compatible hosted store.'],
    ],
  },
  {
    title: 'AI Integration',
    steps: [
      ['User request', 'Ask LoopBot a question, request a listing description or compare a proposed trade.'],
      ['Spring service', 'Build a task-specific request with product information or the two point values.'],
      ['Evaluation', 'Generate a response with an LLM. The fairness check can fall back to point-difference rules.'],
      ['User review', 'The user reviews the suggestion and decides whether to proceed.'],
    ],
  },
  {
    title: 'Barter Pipeline',
    steps: [
      ['Product listing', 'List a product and assign it a point value.'],
      ['Trade request', 'Select an item and propose an exchange.'],
      ['Pending', 'The recipient reviews the offer and any point difference.'],
      ['Decision', 'The recipient can accept or reject the request. A rejection leaves ownership unchanged.'],
      ['Settlement', 'On acceptance, transfer ownership and update reward point balances in one transaction.'],
    ],
  },
]

export const documentFlows = [
  {
    title: 'Extraction Pipeline',
    steps: [
      ['PDF document', 'Read a rental agreement as the input document.'],
      ['Text / OCR', 'Extract text, applying Tesseract OCR to scanned pages.'],
      ['Few-shot prompt', 'Define the six target fields and demonstrate the expected response format.'],
      ['LLM inference', 'Compare extraction with NVIDIA Nemotron and Google Gemini.'],
      ['Structured JSON', 'Parse the six fields into a consistent prediction object.'],
      ['Evaluation', 'Compare exact matches and normalized values against the reference fields.'],
    ],
  },
]

export const onboardingFlows = [
  {
    title: 'Approval Routing',
    steps: [
      ['Application received', 'An n8n webhook receives the customer application.'],
      ['Input validation', 'Check the required fields before routing the application.'],
      ['Duplicate check', 'Compare the application with existing records in Data Tables.'],
      ['Document check', 'Check required document submissions and send incomplete applications back for correction.'],
      ['Risk assessment', 'Deterministic business rules select a review path. High-risk cases require two sequential decisions.'],
    ],
    branches: [
      ['Low risk', 'Operations Executive'],
      ['Medium risk', 'Operations Manager'],
      ['High risk', 'Manager', 'Compliance'],
    ],
    outcomes: ['Approved', 'Rejected', 'Sent Back for Correction'],
  },
  {
    title: 'SLA Monitoring',
    steps: [
      ['Schedule', 'Run a scheduled check independently of new submissions.'],
      ['Pending cases', 'Read open applications and their timestamps.'],
      ['Over 24 hours', 'Identify applications that have waited longer than the review window.'],
      ['Follow-up', 'Flag overdue reviews and retain application history.'],
    ],
  },
  {
    title: 'Error Handling',
    steps: [
      ['Workflow failure', 'Capture failures from the connected workflows.'],
      ['Error context', 'Collect the execution context and failed step.'],
      ['Central log', 'Keep a shared record for troubleshooting and audit review.'],
    ],
  },
]
