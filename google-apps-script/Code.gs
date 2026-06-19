/**
 * श्री सती लाइवस्टॉक ट्रेनिंग सेंटर - Google Apps Script API
 * शीट संरचना:
 * Registrations: Registration Number, Name, Father Name, Mobile, Email, Address, State, District, Course, Registration Date, Status
 * Certificates: Registration Number, Certificate URL, Issue Date
 */

const SHEET_NAMES = {
  registrations: "Registrations",
  certificates: "Certificates",
};

const REGISTRATION_PREFIX = "SSLTC";

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents || "{}");
    const validated = validateRegistrationPayload(payload);

    if (!validated.ok) {
      return jsonResponse(400, { success: false, message: validated.message });
    }

    const lock = LockService.getScriptLock();
    lock.waitLock(30000);

    try {
      const registrationSheet = getSheet(SHEET_NAMES.registrations);
      const duplicate = findDuplicate(registrationSheet, validated.data.mobile, validated.data.email);

      if (duplicate) {
        return jsonResponse(409, {
          success: false,
          message: duplicate === "mobile" ? "यह मोबाइल नंबर पहले से पंजीकृत है।" : "यह ईमेल पहले से पंजीकृत है।",
        });
      }

      const registrationNumber = nextRegistrationNumber(registrationSheet);
      const now = new Date();

      registrationSheet.appendRow([
        registrationNumber,
        validated.data.name,
        validated.data.fatherName,
        validated.data.mobile,
        validated.data.email,
        validated.data.address,
        validated.data.state,
        validated.data.district,
        validated.data.course,
        Utilities.formatDate(now, Session.getScriptTimeZone(), "yyyy-MM-dd HH:mm:ss"),
        "Registered",
      ]);

      return jsonResponse(200, {
        success: true,
        registrationNumber: registrationNumber,
        message: "पंजीकरण सफल हुआ।",
      });
    } finally {
      lock.releaseLock();
    }
  } catch (error) {
    Logger.log(error);
    return jsonResponse(500, {
      success: false,
      message: "तकनीकी समस्या आई। कृपया बाद में पुनः प्रयास करें।",
    });
  }
}

function doGet(e) {
  try {
    const registrationNumber = cleanText((e.parameter.registrationNumber || "").toUpperCase());

    if (!/^SSLTC-\d{4}-\d{5}$/.test(registrationNumber)) {
      return jsonResponse(400, {
        success: false,
        message: "पंजीकरण क्रमांक का प्रारूप सही नहीं है।",
      });
    }

    const certificateSheet = getSheet(SHEET_NAMES.certificates);
    const values = certificateSheet.getDataRange().getValues();

    for (let i = 1; i < values.length; i += 1) {
      const row = values[i];
      const rowRegistrationNumber = cleanText(String(row[0] || "")).toUpperCase();
      if (rowRegistrationNumber !== registrationNumber) continue;

      const certificateUrl = cleanText(String(row[1] || ""));
      const issueDate = cleanText(String(row[2] || ""));

      if (!certificateUrl) {
        return jsonResponse(404, {
          success: false,
          message: "प्रमाणपत्र अभी उपलब्ध नहीं है।",
        });
      }

      return jsonResponse(200, {
        success: true,
        certificateUrl: certificateUrl,
        issueDate: issueDate,
      });
    }

    return jsonResponse(404, {
      success: false,
      message: "इस पंजीकरण क्रमांक के लिए प्रमाणपत्र उपलब्ध नहीं है।",
    });
  } catch (error) {
    Logger.log(error);
    return jsonResponse(500, {
      success: false,
      message: "तकनीकी समस्या आई। कृपया बाद में पुनः प्रयास करें।",
    });
  }
}

function validateRegistrationPayload(data) {
  const payload = {
    name: cleanText(data.name),
    fatherName: cleanText(data.fatherName),
    mobile: normalizeMobile(data.mobile),
    email: cleanText(String(data.email || "")).toLowerCase(),
    address: cleanText(data.address),
    state: cleanText(data.state),
    district: cleanText(data.district),
    course: cleanText(data.course),
  };

  for (const key in payload) {
    if (!payload[key]) {
      return { ok: false, message: "कृपया सभी आवश्यक जानकारी भरें।" };
    }
  }

  if (!/^[6-9]\d{9}$/.test(payload.mobile)) {
    return { ok: false, message: "मोबाइल नंबर सही नहीं है।" };
  }

  if (!isValidEmail(payload.email)) {
    return { ok: false, message: "ईमेल पता सही नहीं है।" };
  }

  return { ok: true, data: payload };
}

function normalizeMobile(value) {
  return String(value || "").replace(/\D/g, "").slice(0, 10);
}

function isValidEmail(value) {
  if (!value || value.length > 254 || value.indexOf(" ") !== -1) return false;

  const parts = value.split("@");
  if (parts.length !== 2) return false;

  const local = parts[0];
  const domain = parts[1];
  if (!local || !domain || domain.length < 3) return false;
  if (domain.indexOf(".") === -1) return false;
  if (domain.charAt(0) === "." || domain.charAt(domain.length - 1) === ".") return false;

  return true;
}

function cleanText(value) {
  return String(value || "")
    .trim()
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ");
}

function findDuplicate(sheet, mobile, email) {
  const values = sheet.getDataRange().getValues();

  for (let i = 1; i < values.length; i += 1) {
    const rowMobile = normalizeMobile(values[i][3]);
    const rowEmail = cleanText(String(values[i][4] || "")).toLowerCase();

    if (rowMobile && rowMobile === mobile) return "mobile";
    if (rowEmail && rowEmail === email) return "email";
  }

  return "";
}

function nextRegistrationNumber(registrationSheet) {
  const currentYear = new Date().getFullYear();
  const values = registrationSheet.getDataRange().getValues();
  let maxSequence = 0;

  for (let i = 1; i < values.length; i += 1) {
    const registrationNumber = String(values[i][0] || "").trim();
    const match = registrationNumber.match(/^SSLTC-(\d{4})-(\d{5})$/);

    if (!match) continue;
    const year = Number(match[1]);
    const sequence = Number(match[2]);

    if (year === currentYear && sequence > maxSequence) {
      maxSequence = sequence;
    }
  }

  const nextSequence = String(maxSequence + 1).padStart(5, "0");
  return `${REGISTRATION_PREFIX}-${currentYear}-${nextSequence}`;
}

function getSheet(name) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name);
  if (!sheet) {
    throw new Error(`Sheet not found: ${name}`);
  }

  return sheet;
}

function jsonResponse(statusCode, data) {
  return ContentService.createTextOutput(
    JSON.stringify({ statusCode: statusCode, ...data }),
  ).setMimeType(ContentService.MimeType.JSON);
}
