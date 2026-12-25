import React from "react";
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import { createRoot } from "react-dom/client";

import App from "./src/App.jsx";

const lazyRoute = (loadPage) => async () => ({
  Component: (await loadPage()).default
});


window.addEventListener("error", (event) => {
  console.error(event.error);
})
// window.onload= (event) => {
//   const path=window.location.pathname;
//   if(!path.startsWith("/problemset"))
//   window.localStorage.removeItem("searchParms");
// };

// Define the router
const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path="/" element={<App />}>
        <Route index lazy={lazyRoute(() => import("./src/home.jsx"))} />
        <Route path="problemset/*" lazy={lazyRoute(() => import("./src/problemset.jsx"))} />
        <Route path="profile" lazy={lazyRoute(() => import("./src/profile.jsx"))} />
        <Route path='recommended' lazy={lazyRoute(() => import("./src/recommendation.jsx"))} />
        <Route path="sheets/*" lazy={lazyRoute(() => import("./src/sheets.jsx"))}>
          {/* <Route path="questions/*" element={<SheetQuestions />} /> */}
        </Route>
        <Route path="credentials" lazy={lazyRoute(() => import("./src/credentials.jsx"))} />
        <Route path="*" element={<h1>Not Found</h1>} />
      </Route>
      <Route path="/login" lazy={lazyRoute(() => import("./src/login.jsx"))} />
      <Route path="/signup" lazy={lazyRoute(() => import("./src/signup.jsx"))} />
      <Route path="/verify-email" lazy={lazyRoute(() => import("./src/verifyEmail.jsx"))} />
      <Route path="/admin" lazy={lazyRoute(() => import("./src/admin.jsx"))} />
      <Route path="/forgotpassword" lazy={lazyRoute(() => import("./src/forgotPassword.jsx"))} />
      <Route path="/resetpassword" lazy={lazyRoute(() => import("./src/resetPassword.jsx"))} />
    </>
  )
);
// Render the app
createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
);
