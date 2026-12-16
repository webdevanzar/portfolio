import erp from "@/public/images/erp.svg";
import whatsapp from "@/public/images/whatsapp.svg";
import backend from "@/public/images/backend.svg";

export const projects = [
  {
    id: "erp",
    illustration: erp.src as string,
    label: "Flagship",
    category: "Flagship SaaS Platform",
    title: "ERP / CRM SaaS Platform",
    description:
      "One workspace for customer records, business operations and payments, with role-based access for each team.",
    role: "Full-stack development",
    overview:
      "Customer records and business operations often describe the same transaction from different angles. A sales team needs the customer history, while an administrator needs to see the payment and the work it triggers.",
    approach:
      "I built the React dashboard and the Node.js APIs behind it. The API checks permissions before it reads or changes a record. Prisma connects the service to PostgreSQL, while Redis caches repeat reads and background jobs handle follow-up work.",
    workflow: {
      title: "From an order to a dashboard update",
      record: "Order #1048",
      steps: [
        {
          label: "Access",
          title: "Check who can edit the order",
          text: "A team member opens a customer order. The API checks the signed-in user’s role before allowing a payment update.",
          event: "Permission granted",
          values: [
            ["Role", "Operations"],
            ["Action", "Update order"],
            ["Payment", "Pending"],
          ],
        },
        {
          label: "Payment",
          title: "Connect the payment to the customer",
          text: "The payment provider confirms the transaction. The application links the result to the order so both teams can work from the same record.",
          event: "Payment recorded",
          values: [
            ["Customer", "C-204"],
            ["Payment", "Confirmed"],
            ["Follow-up", "Queued"],
          ],
        },
        {
          label: "Dashboard",
          title: "Bring the dashboard up to date",
          text: "A background job refreshes the order summary. The next dashboard request can read the updated totals from the cache.",
          event: "Summary updated",
          values: [
            ["Order", "Paid"],
            ["Job", "Complete"],
            ["Summary", "Refreshed"],
          ],
        },
      ],
    },
    stack: ["Node.js", "TypeScript", "PostgreSQL", "Prisma", "Redis", "React"],
    capabilities: [
      "Backend Architecture",
      "Authentication & Authorization",
      "RBAC",
      "REST APIs",
      "PostgreSQL & Prisma",
      "Redis Caching",
      "Background Jobs",
      "Workflow Automation",
      "Payment Integrations",
      "Admin Dashboard",
    ],
  },
  {
    id: "whatsapp",
    illustration: whatsapp.src as string,
    label: "Messaging API",
    category: "Communication Infrastructure",
    title: "WhatsApp Third-Party Provider Platform",
    description:
      "A messaging API that connects business applications to WhatsApp and tracks messages through delivery.",
    role: "Backend development",
    overview:
      "A customer asking about an order expects a reply in the same conversation. The order lives in a business application, while the incoming question and delivery updates arrive through WhatsApp.",
    approach:
      "I built a TypeScript backend to connect those systems. REST endpoints handle messages, PostgreSQL stores the conversation data, and the integration layer translates between application requests and the WhatsApp API.",
    workflow: {
      title: "Following an order enquiry",
      record: "Conversation #027",
      steps: [
        {
          label: "Receive",
          title: "Capture the incoming question",
          text: "A customer asks where their order is. An incoming WhatsApp event gives the service the message and the conversation it belongs to.",
          event: "Message received",
          values: [
            ["Channel", "WhatsApp"],
            ["Direction", "Inbound"],
            ["Topic", "Order status"],
          ],
        },
        {
          label: "Route",
          title: "Find the relevant order",
          text: "The business application looks up the order and prepares a reply with its current status. The messaging service handles the WhatsApp-specific format.",
          event: "Reply prepared",
          values: [
            ["Order", "#1048"],
            ["Status", "In transit"],
            ["Reply", "Tracking link"],
          ],
        },
        {
          label: "Deliver",
          title: "Follow the reply through delivery",
          text: "The provider accepts the outbound message. A later delivery event identifies the same message so the application can show when it reached the customer.",
          event: "Reply delivered",
          values: [
            ["Direction", "Outbound"],
            ["Message", "MSG-028"],
            ["Delivery", "Confirmed"],
          ],
        },
      ],
    },
    stack: ["Node.js", "TypeScript", "PostgreSQL", "REST APIs"],
    capabilities: [
      "WhatsApp API Integration",
      "Messaging Workflows",
      "External Service Integration",
      "Message Handling",
      "Business Integrations",
      "REST APIs",
      "PostgreSQL",
    ],
  },
  {
    id: "backend",
    illustration: backend.src as string,
    label: "Infrastructure",
    category: "Systems & Automation",
    title: "Backend Systems & Integrations",
    description:
      "Scheduled jobs, payment integrations and Redis caching for business tasks that run in the background.",
    role: "Backend engineering",
    overview:
      "A payment can finish at the gateway while the application still shows it as pending. Checking every payment whenever someone opens a dashboard makes the page depend on the speed of an external service.",
    approach:
      "I built scheduled processes and workers for recurring tasks and third-party API calls. The workers handle external requests in the background, and Redis makes frequently requested results available to the application.",
    workflow: {
      title: "Checking a pending payment",
      record: "Payment check #082",
      steps: [
        {
          label: "Schedule",
          title: "Start a recurring check",
          text: "A scheduled task selects a payment that still needs confirmation. It hands the check to a worker so the customer can leave the page.",
          event: "Job scheduled",
          values: [
            ["Trigger", "Cron"],
            ["Payment", "Pending"],
            ["Worker", "Waiting"],
          ],
        },
        {
          label: "Verify",
          title: "Ask the payment provider",
          text: "The worker uses the transaction reference to request the latest status from the gateway. The result determines whether the payment record needs an update.",
          event: "Gateway responded",
          values: [
            ["Reference", "TX-082"],
            ["Gateway", "Confirmed"],
            ["Worker", "Processing"],
          ],
        },
        {
          label: "Refresh",
          title: "Publish the latest result",
          text: "The application records the confirmed payment and refreshes the cached summary. The dashboard can now display the result without another gateway request.",
          event: "Check complete",
          values: [
            ["Payment", "Confirmed"],
            ["Cache", "Updated"],
            ["Worker", "Complete"],
          ],
        },
      ],
    },
    stack: ["Redis", "Cron Jobs", "Payments", "Workers"],
    capabilities: [
      "Payment Gateways",
      "Redis Caching",
      "Cron Jobs",
      "Background Workers",
      "Scheduled Processes",
      "External APIs",
      "Business Automation",
    ],
  },
];

export type Project = (typeof projects)[number];
