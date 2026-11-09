export const getMenuList = (t) => [
  //Content
  {
    title: t("L'ARENA"),
    classsChange: "menu-title",
  },
  //Dashboard
  {
    title: t("Dashboard"),
    iconStyle: <i className="fi fi-rr-home" />,
    to: "dashboard",
  },
  {
    title: t("Members"),
    iconStyle: <i className="fi fi-rs-employees" />,
    to: "members",
  },
  // {
  //   title: t("Core HR"),
  //   iconStyle: <i className="fi fi-rr-hr" />,
  //   to: "core-hr",
  // },
  {
    title: t("Expenses"),
    iconStyle: <i className="fi fi-rr-file-invoice-dollar" />,
    to: "expenses",
  },
  {
    title: t("Performance"),
    iconStyle: <i className="fi fi-rs-dashboard" />,
    to: "athlete-performance",
  },
  // //Tasks
  // {
  //   title: t("Tasks"),
  //   classsChange: "mm-collapse",
  //   iconStyle: <i className="fi fi-rr-note" />,
  //   content: [
  //     {
  //       title: t("Tasks"),
  //       to: "task",
  //     },
  //     {
  //       title: t("Task Summary"),
  //       to: "task-summary",
  //     },
  //   ],
  // },
  // {
  //   title: t("Performance"),
  //   iconStyle: <i className="fi fi-rs-dashboard" />,
  //   to: "performance",
  // },
  // {
  //   title: t("Projects"),
  //   iconStyle: <i className="fi fi-rr-workflow-alt" />,
  //   to: "project",
  // },

  // {
  //   title: t("Reports"),
  //   iconStyle: <i className="fi fi-rr-file-medical-alt" />,
  //   to: "reports",
  // },

  // {
  //   title: t("Manage Clients"),
  //   iconStyle: <i className="fi fi-rr-user-gear" />,
  //   to: "manage-client",
  // },
  // {
  //   title: t("Blog"),
  //   iconStyle: <i className="fi fi-rr-blog-text" />,
  //   to: "blog-1",
  // },
  // {
  //   title: t("OUR FEATURES"),
  //   classsChange: "menu-title",
  // },
  // //Apps
  // {
  //   title: t("Apps"),
  //   classsChange: "mm-collapse",
  //   iconStyle: <i className="fi fi-rs-comment-user" />,
  //   content: [
  //     {
  //       title: t("Chat"),
  //       to: "chat",
  //     },
  //     {
  //       title: t("Users Manager"),
  //       hasMenu: true,
  //       content: [
  //         {
  //           title: t("User"),
  //           to: "user",
  //         },
  //         // {
  //         //     title:'Add User',
  //         //     to:'/edit-profile'
  //         // },
  //         {
  //           title: t("Roles Listing"),
  //           to: "user-roles",
  //         },
  //         {
  //           title: t("Add Roles"),
  //           to: "add-role",
  //         },
  //         {
  //           title: t("App Profile"),
  //           to: "app-profile",
  //         },
  //         {
  //           title: t("App Profile 2"),
  //           to: "app-profile-2",
  //         },
  //         {
  //           title: t("Edit Profile"),
  //           to: "edit-profile",
  //         },
  //         {
  //           title: t("Post Details"),
  //           to: "post-details",
  //         },
  //       ],
  //     },
  //     {
  //       title: t("Customer Manager"),
  //       hasMenu: true,

  //       content: [
  //         {
  //           title: t("Customer"),
  //           to: "customer",
  //         },
  //         {
  //           title: t("Customer Profile"),
  //           to: "customer-profile",
  //         },
  //       ],
  //     },
  //     {
  //       title: t("Contacts"),
  //       to: "contacts",
  //     },
  //     {
  //       title: t("Email"),
  //       hasMenu: true,
  //       content: [
  //         {
  //           title: t("Compose"),
  //           to: "email-compose",
  //         },
  //         {
  //           title: t("Index"),
  //           to: "email-inbox",
  //         },
  //         {
  //           title: t("Read"),
  //           to: "email-read",
  //         },
  //       ],
  //     },
  //     {
  //       title: t("Calendar"),
  //       to: "app-calender",
  //     },

  //     {
  //       title: t("Shop"),
  //       hasMenu: true,
  //       content: [
  //         {
  //           title: t("Product Grid"),
  //           to: "ecom-product-grid",
  //         },
  //         {
  //           title: t("Product List"),
  //           to: "ecom-product-list",
  //         },
  //         {
  //           title: t("Product Details"),
  //           to: "ecom-product-detail",
  //         },
  //         {
  //           title: t("Order"),
  //           to: "ecom-product-order",
  //         },
  //         {
  //           title: t("Checkout"),
  //           to: "ecom-checkout",
  //         },
  //         {
  //           title: t("Invoice"),
  //           to: "ecom-invoice",
  //         },
  //         {
  //           title: t("Customers"),
  //           to: "ecom-customers",
  //         },
  //       ],
  //     },
  //   ],
  // },

  // {
  //   title: t("Profile"),
  //   classChange: "mm-collapse",
  //   iconStyle: <i className="fi fi-rs-user" />,
  //   content: [
  //     {
  //       title: t("Overview"),
  //       to: "profile/overview",
  //     },
  //     {
  //       title: t("Projects"),
  //       to: "profile/projects",
  //     },
  //     {
  //       title: t("Projects Details"),
  //       to: "profile/projects-details",
  //     },
  //     {
  //       title: t("Campaigns"),
  //       to: "profile/campaigns",
  //     },
  //     {
  //       title: t("Documents"),
  //       to: "profile/documents",
  //     },
  //     {
  //       title: t("Followers"),
  //       to: "profile/followers",
  //     },
  //     {
  //       title: t("Activity"),
  //       to: "profile/activity",
  //     },
  //   ],
  // },
  // //Account
  // {
  //   title: t("Account"),
  //   classChange: "mm-collapse",
  //   iconStyle: <i className="fi fi-rr-user-skill-gear" />,
  //   content: [
  //     {
  //       title: t("Overview"),
  //       to: "account/overview",
  //     },
  //     {
  //       title: t("Settings"),
  //       to: "account/settings",
  //     },
  //     {
  //       title: t("Security"),
  //       to: "account/security",
  //     },
  //     {
  //       title: t("Activity"),
  //       to: "account/activity",
  //     },
  //     {
  //       title: t("Billing"),
  //       to: "account/billing",
  //     },
  //     {
  //       title: t("Statements"),
  //       to: "account/statements",
  //     },
  //     {
  //       title: t("Referrals"),
  //       to: "account/referrals",
  //     },
  //     {
  //       title: t("Api Keys"),
  //       to: "account/api-keys",
  //     },
  //     {
  //       title: t("Logs"),
  //       to: "account/logs",
  //     },
  //   ],
  // },

  // //AiKit Pages
  // {
  //   title: t("AIKit"),
  //   classsChange: "mm-collapse",
  //   // update:"NEW",
  //   iconStyle: <i className="fi fi-rs-microchip-ai" />,
  //   content: [
  //     {
  //       title: t("Auto Writer"),
  //       to: "aikit/auto-write",
  //     },
  //     {
  //       title: t("Scheduler"),
  //       to: "aikit/scheduled",
  //     },
  //     {
  //       title: t("Repurpose"),
  //       to: "aikit/repurpose",
  //     },
  //     {
  //       title: t("RSS"),
  //       to: "aikit/rss",
  //     },
  //     {
  //       title: t("Chatbot"),
  //       to: "aikit/chatbot",
  //     },
  //     {
  //       title: t("Fine-tune Models"),
  //       to: "aikit/fine-tune-models",
  //     },
  //     {
  //       title: t("AI Menu Prompts"),
  //       to: "aikit/prompt",
  //     },
  //     {
  //       title: t("Settings"),
  //       to: "aikit/setting",
  //     },
  //     {
  //       title: t("Export/Import Settings"),
  //       to: "aikit/import",
  //     },
  //   ],
  // },
  // //CMS
  // {
  //   title: t("CMS"),
  //   classsChange: "mm-collapse",
  //   iconStyle: <i className="fi fi-rr-workflow-setting-alt" />,
  //   content: [
  //     {
  //       title: t("Content"),
  //       to: "content",
  //     },
  //     {
  //       title: t("Add Content"),
  //       to: "add-content",
  //     },
  //     {
  //       title: t("Menus"),
  //       to: "menu",
  //     },
  //     {
  //       title: t("Email Template"),
  //       to: "email-template",
  //     },
  //     {
  //       title: t("Add Email"),
  //       to: "add-email",
  //     },
  //     {
  //       title: t("Blog"),
  //       to: "blog",
  //     },
  //     {
  //       title: t("Blog Category"),
  //       to: "blog-category",
  //     },
  //     {
  //       title: t("Add Blog"),
  //       to: "add-blog",
  //     },
  //   ],
  // },

  // //Pages
  // {
  //   title: t("Pages"),
  //   classsChange: "mm-collapse",
  //   iconStyle: <i className="fi fi-rr-web-design" />,
  //   content: [
  //     {
  //       title: t("Error"),
  //       hasMenu: true,
  //       content: [
  //         {
  //           title: t("Error 400"),
  //           to: "page-error-400",
  //         },
  //         {
  //           title: t("Error 403"),
  //           to: "page-error-403",
  //         },
  //         {
  //           title: t("Error 404"),
  //           to: "page-error-404",
  //         },
  //         {
  //           title: t("Error 500"),
  //           to: "page-error-500",
  //         },
  //         {
  //           title: t("Error 503"),
  //           to: "page-error-503",
  //         },
  //       ],
  //     },
  //     {
  //       title: t("Lock Screen"),
  //       to: "page-lock-screen",
  //     },
  //   ],
  // },
];
