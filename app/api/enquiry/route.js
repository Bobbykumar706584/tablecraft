import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    // Check environment configuration
    const missingVariables = [
      "RESEND_API_KEY",
      "ENQUIRY_TO_EMAIL",
      "ENQUIRY_FROM_EMAIL",
    ].filter((key) => !process.env[key]?.trim());

    if (missingVariables.length > 0) {
      console.error("Missing environment variables:", missingVariables);

      return NextResponse.json(
        {
          error: "Email service is not configured. Please contact us directly.",
        },
        { status: 500 },
      );
    }

    const { name, company, phone, email, country, range, message, website } =
      await request.json();

    // Honeypot spam protection
    if (website) {
      return NextResponse.json({ success: true });
    }

    // Validate required fields
    const required = [name, phone, company, email, country, message];

    if (required.some((value) => typeof value !== "string" || !value.trim())) {
      return NextResponse.json(
        { error: "Please complete all required fields." },
        { status: 400 },
      );
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    if (!/^[+()\d\s.-]{7,20}$/.test(phone)) {
      return NextResponse.json(
        { error: "Please enter a valid contact number." },
        { status: 400 },
      );
    }

    const safe = (value) =>
      String(value ?? "")
        .trim()
        .slice(0, 5000);

    const resend = new Resend(process.env.RESEND_API_KEY);

    const { data, error } = await resend.emails.send({
      from: process.env.ENQUIRY_FROM_EMAIL,
      to: [process.env.ENQUIRY_TO_EMAIL],
      replyTo: safe(email),
      subject: `New tableware quote enquiry — ${safe(company).slice(0, 120)}`,
      text: [
        "New quote enquiry received from Tablecraft Export.",
        "",
        `Name: ${safe(name)}`,
        `Contact Number: ${safe(phone)}`,
        `Company: ${safe(company)}`,
        `Email: ${safe(email)}`,
        `Destination country: ${safe(country)}`,
        `Product range: ${safe(range)}`,
        "",
        "Products and quantities:",
        safe(message),
      ].join("\n"),
    });

    if (error) {
      console.error("Resend API error:", error);

      return NextResponse.json(
        { error: "Unable to send your enquiry. Please try again." },
        { status: 502 },
      );
    }

    console.log("Enquiry email sent successfully:", data?.id);

    return NextResponse.json({
      success: true,
      message: "Your enquiry has been sent successfully.",
    });
  } catch (error) {
    console.error("Enquiry API error:", error);

    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}

// import { NextResponse } from "next/server";
// import { Resend } from "resend";

// export const runtime = "nodejs";

// export async function POST(request) {
//   try {
//     // Check environment configuration
//     const missingVariables = [
//       "RESEND_API_KEY",
//       "ENQUIRY_TO_EMAIL",
//       "ENQUIRY_FROM_EMAIL",
//     ].filter((key) => !process.env[key]?.trim());

//     if (missingVariables.length > 0) {
//       console.error("Missing environment variables:", missingVariables);

//       return NextResponse.json(
//         { error: "Email service is not configured. Please contact us directly." },
//         { status: 500 }
//       );
//     }

//     const {
//       name,
//       company,
//       phone,
//       email,
//       country,
//       range,
//       message,
//       website,
//     } = await request.json();

//     // Honeypot spam protection
//     if (website) {
//       return NextResponse.json({ success: true });
//     }

//     // Validate required fields
//     const required = [name, phone, company, email, country, message];

//     if (required.some((value) => typeof value !== "string" || !value.trim())) {
//       return NextResponse.json(
//         { error: "Please complete all required fields." },
//         { status: 400 }
//       );
//     }

//     if (!/^\S+@\S+\.\S+$/.test(email)) {
//       return NextResponse.json(
//         { error: "Please enter a valid email address." },
//         { status: 400 }
//       );
//     }

//     if (!/^[+()\d\s.-]{7,20}$/.test(phone)) {
//       return NextResponse.json(
//         { error: "Please enter a valid contact number." },
//         { status: 400 }
//       );
//     }

//     const safe = (value) =>
//       String(value ?? "").trim().slice(0, 5000);

//     // Escape user input before inserting it into HTML
//     const escapeHtml = (value) =>
//       safe(value).replace(/[&<>"']/g, (char) => ({
//         "&": "&amp;",
//         "<": "&lt;",
//         ">": "&gt;",
//         '"': "&quot;",
//         "'": "&#39;",
//       })[char]);

//     const customerName = escapeHtml(name);
//     const customerCompany = escapeHtml(company);
//     const customerEmail = escapeHtml(email);
//     const customerPhone = escapeHtml(phone);
//     const customerCountry = escapeHtml(country);
//     const productRange = escapeHtml(range || "Not specified");
//     const requirements = escapeHtml(message).replace(/\n/g, "<br>");

//     const resend = new Resend(process.env.RESEND_API_KEY);

//     const { data, error } = await resend.emails.send({
//       from: process.env.ENQUIRY_FROM_EMAIL,
//       to: [process.env.ENQUIRY_TO_EMAIL],
//       replyTo: safe(email),
//       subject: `New Quote Enquiry | ${safe(company).slice(0, 120)}`,

//       // Plain-text fallback
//       text: [
//         "New quote enquiry received from Tablecraft Export.",
//         "",
//         `Name: ${safe(name)}`,
//         `Company: ${safe(company)}`,
//         `Contact Number: ${safe(phone)}`,
//         `Email: ${safe(email)}`,
//         `Destination country: ${safe(country)}`,
//         `Product range: ${safe(range)}`,
//         "",
//         "Products and quantities:",
//         safe(message),
//       ].join("\n"),

//       // Professional HTML email
//       html: `
// <!DOCTYPE html>
// <html>
// <head>
//   <meta charset="UTF-8">
//   <meta name="viewport" content="width=device-width, initial-scale=1.0">
//   <title>New Tablecraft Export Enquiry</title>
// </head>

// <body style="margin:0;padding:0;background-color:#eef0ef;font-family:Arial,Helvetica,sans-serif;color:#1c2b2e;">

//   <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#eef0ef;padding:30px 12px;">
//     <tr>
//       <td align="center">

//         <table width="100%" cellpadding="0" cellspacing="0" border="0"
//           style="max-width:650px;background:#ffffff;border-radius:10px;overflow:hidden;">

//           <!-- BRAND HEADER -->
//           <tr>
//             <td style="background:#1f3d36;padding:32px 35px;">
//               <h1 style="margin:0;color:#ffffff;font-size:25px;letter-spacing:1px;">
//                 TABLECRAFT EXPORT
//               </h1>
//               <p style="margin:9px 0 0;color:#d5e2dc;font-size:11px;letter-spacing:2px;">
//                 HOTEL TABLEWARE & EXPORT SOLUTIONS
//               </p>
//             </td>
//           </tr>

//           <!-- INTRODUCTION -->
//           <tr>
//             <td style="padding:35px 35px 20px;">
//               <p style="margin:0 0 10px;color:#7fa99b;font-size:12px;font-weight:bold;letter-spacing:2px;">
//                 NEW BUSINESS ENQUIRY
//               </p>

//               <h2 style="margin:0;color:#1c2b2e;font-size:26px;line-height:1.3;">
//                 New Quote Request Received
//               </h2>

//               <p style="margin:14px 0 0;color:#667579;font-size:14px;line-height:1.8;">
//                 A potential customer has submitted a tableware enquiry
//                 through your website. Here are their details and requirements.
//               </p>
//             </td>
//           </tr>

//           <!-- CUSTOMER INFORMATION -->
//           <tr>
//             <td style="padding:15px 35px 25px;">

//               <h3 style="margin:0 0 16px;color:#1f3d36;font-size:17px;">
//                 Customer Information
//               </h3>

//               <table width="100%" cellpadding="0" cellspacing="0" border="0"
//                 style="font-size:14px;border-collapse:collapse;">

//                 <tr>
//                   <td width="38%" style="padding:13px;background:#f5f7f6;color:#667579;">
//                     Customer Name
//                   </td>
//                   <td style="padding:13px;background:#f5f7f6;color:#1c2b2e;font-weight:bold;">
//                     ${customerName}
//                   </td>
//                 </tr>

//                 <tr>
//                   <td style="padding:13px;border-bottom:1px solid #e5e9e7;color:#667579;">
//                     Company / Hotel
//                   </td>
//                   <td style="padding:13px;border-bottom:1px solid #e5e9e7;font-weight:bold;">
//                     ${customerCompany}
//                   </td>
//                 </tr>

//                 <tr>
//                   <td style="padding:13px;border-bottom:1px solid #e5e9e7;color:#667579;">
//                     Email Address
//                   </td>
//                   <td style="padding:13px;border-bottom:1px solid #e5e9e7;">
//                     <a href="mailto:${customerEmail}" style="color:#1f6b58;text-decoration:none;">
//                       ${customerEmail}
//                     </a>
//                   </td>
//                 </tr>

//                 <tr>
//                   <td style="padding:13px;border-bottom:1px solid #e5e9e7;color:#667579;">
//                     Contact Number
//                   </td>
//                   <td style="padding:13px;border-bottom:1px solid #e5e9e7;">
//                     <a href="tel:${customerPhone}" style="color:#1f6b58;text-decoration:none;font-weight:bold;">
//                       ${customerPhone}
//                     </a>
//                   </td>
//                 </tr>

//                 <tr>
//                   <td style="padding:13px;color:#667579;">
//                     Destination Country
//                   </td>
//                   <td style="padding:13px;font-weight:bold;">
//                     ${customerCountry}
//                   </td>
//                 </tr>

//               </table>
//             </td>
//           </tr>

//           <!-- PRODUCT REQUIREMENTS -->
//           <tr>
//             <td style="padding:0 35px 30px;">

//               <h3 style="margin:0 0 16px;color:#1f3d36;font-size:17px;">
//                 Product Requirements
//               </h3>

//               <table width="100%" cellpadding="0" cellspacing="0" border="0"
//                 style="background:#f0f5f2;border-left:4px solid #7fa99b;">
//                 <tr>
//                   <td style="padding:20px;">

//                     <p style="margin:0 0 8px;color:#667579;font-size:11px;font-weight:bold;letter-spacing:1px;">
//                       SELECTED PRODUCT RANGE
//                     </p>

//                     <p style="margin:0 0 20px;color:#1c2b2e;font-size:16px;font-weight:bold;">
//                       ${productRange}
//                     </p>

//                     <p style="margin:0 0 10px;color:#667579;font-size:11px;font-weight:bold;letter-spacing:1px;">
//                       PRODUCTS & QUANTITIES
//                     </p>

//                     <p style="margin:0;color:#1c2b2e;font-size:14px;line-height:1.8;">
//                       ${requirements}
//                     </p>

//                   </td>
//                 </tr>
//               </table>

//             </td>
//           </tr>

//           <!-- REPLY BUTTON -->
//           <tr>
//             <td align="center" style="padding:0 35px 35px;">

//               <a href="mailto:${customerEmail}"
//                 style="display:inline-block;background:#1f3d36;color:#ffffff;text-decoration:none;padding:15px 30px;border-radius:5px;font-size:14px;font-weight:bold;">
//                 Reply to Customer
//               </a>

//             </td>
//           </tr>

//           <!-- FOOTER -->
//           <tr>
//             <td align="center" style="background:#f5f7f6;padding:25px 30px;">

//               <p style="margin:0;color:#1f3d36;font-size:14px;font-weight:bold;letter-spacing:1px;">
//                 TABLECRAFT EXPORT
//               </p>

//               <p style="margin:9px 0 0;color:#7b898b;font-size:11px;line-height:1.7;">
//                 Automated enquiry notification from your website.<br>
//                 Please respond to the customer at your earliest convenience.
//               </p>

//             </td>
//           </tr>

//         </table>

//       </td>
//     </tr>
//   </table>

// </body>
// </html>
//       `,
//     });

//     if (error) {
//       console.error("Resend API error:", error);

//       return NextResponse.json(
//         { error: "Unable to send your enquiry. Please try again." },
//         { status: 502 }
//       );
//     }

//     console.log("Enquiry email sent successfully:", data?.id);

//     return NextResponse.json({
//       success: true,
//       message: "Your enquiry has been sent successfully.",
//     });

//   } catch (error) {
//     console.error("Enquiry API error:", error);

//     return NextResponse.json(
//       { error: "Something went wrong. Please try again." },
//       { status: 500 }
//     );
//   }
// }
