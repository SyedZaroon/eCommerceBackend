export const APPLICATIONS = {
  client: {
    origin: process.env.CLIENT_URL,
    cookieName: "clientToken",
    roles: ["Admin", "Manager", "Customer"],
  },
  dashboard: {
    origin: process.env.DASHBOARD_URL,
    cookieName: "dashboardToken",
    roles: ["Admin", "Manager"],
  },
};

export const getApplication = (origin) =>
  Object.values(APPLICATIONS).find((application) => application.origin === origin);
