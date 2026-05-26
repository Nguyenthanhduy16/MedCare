import React, { useMemo, useEffect } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";

import { Layout } from "./Layout";
import { Dashboard } from "./Dashboard";
import { Schedule } from "./Schedule";
import { Patients } from "./Patients";
import { Statistics } from "./Statistics";
import { Settings } from "./Settings";
import { PatientProfile } from "./PatientProfile";
import { Consultation } from "./Consultation";
import { Conclusion } from "./Conclusion";
import { Conversations } from "./Conversations";

export function DoctorApp({ onLogout, userName }: { onLogout: () => void, userName: string }) {
  const router = useMemo(() => createBrowserRouter([
    {
      path: "/",
      element: <Layout onLogout={onLogout} userName={userName} />,
      children: [
        { index: true, element: <Dashboard /> },
        { path: "conversations", element: <Conversations /> },
        { path: "schedule", element: <Schedule /> },
        { path: "patients", element: <Patients /> },
        { path: "statistics", element: <Statistics /> },
        { path: "settings", element: <Settings /> },
        { path: "patients/:id", element: <PatientProfile /> },
        { path: "consultation/:id", element: <Consultation /> },
        { path: "conclusion/:id", element: <Conclusion /> },
      ],
    },
  ]), [onLogout, userName]);

  useEffect(() => {
    return () => router.dispose();
  }, [router]);

  return <RouterProvider router={router} />;
}
