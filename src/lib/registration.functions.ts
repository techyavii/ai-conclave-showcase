import { createServerFn } from "@tanstack/react-start";

import { registrationSchema } from "./registration-schema";
import { appendRegistrationRow, sendRegistrationEmail } from "./registration.server";

export const submitRegistration = createServerFn({ method: "POST" })
  .validator(registrationSchema)
  .handler(async ({ data }) => {
    const [emailResult, sheetResult] = await Promise.allSettled([
      sendRegistrationEmail(data),
      appendRegistrationRow(data),
    ]);

    if (emailResult.status === "rejected") {
      console.error("Registration email failed:", emailResult.reason);
    }
    if (sheetResult.status === "rejected") {
      console.error("Registration sheet append failed:", sheetResult.reason);
    }

    if (emailResult.status === "rejected" && sheetResult.status === "rejected") {
      throw new Error("Could not submit your registration. Please try again shortly.");
    }

    return { success: true } as const;
  });
