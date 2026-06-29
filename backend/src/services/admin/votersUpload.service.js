import XLSX from "xlsx";

const PHONE_REGEX =
    /^([+]91)?[0-9]{10}$/;

const VALID_GENDERS = [
    "M",
    "F",
];

const VALID_CATEGORIES = [
    "GEN",
    "OBC",
    "SC",
    "ST",
];

export const parseExcelBuffer = (
    buffer
) => {
    const workbook = XLSX.read(buffer, {
            type: "buffer",
        });

    const firstSheet = workbook.Sheets[workbook.SheetNames[0]];

    return XLSX.utils.sheet_to_json(
        firstSheet, {
            defval: "",
        }
    );
};

export const validateRows = (
    rows
) => {
    const valid = [];
    const invalid = [];

    const seen = new Set();

    rows.forEach(
        (row, index) => {
            const errors = [];

            const name = String(row.Name ?? "").trim();

            const age = Number(row.Age);

            const gender = String(row.Gender ?? "").trim().toUpperCase();

            const contact = String(row.Contact ?? "").trim();

            const address = String(row.Address ?? "").trim();

            const category = String(row.Category ?? "").trim().toUpperCase();

            if (!name) {
                errors.push("Name missing");
            }

            if (!row.Age && row.Age !== 0) {
                errors.push("Age missing");
            }

            if (row.Age &&(Number.isNaN(age) || age < 18)) {
                errors.push("Invalid age");
            }

            if (!VALID_GENDERS.includes(gender)) {
                errors.push("Gender must be M or F");
            }

            if (!PHONE_REGEX.test(contact)) {
                errors.push("Invalid phone number");
            }

            if (!address) {
                errors.push("Address missing");
            }

            if (!VALID_CATEGORIES.includes(category)) {
                errors.push("Invalid category");
            }

            const duplicateKey =
                `${name}|${contact}`;

            if (seen.has(duplicateKey)) {
                errors.push("Duplicate row in file");
            }

            seen.add(duplicateKey);

            const voter = {
                name,
                age,
                gender,
                contact,
                address,
                category,
            };

            if (errors.length > 0) {
                invalid.push({
                    row: index + 2,
                    errors,
                    data: voter,
                });

                return;
            }

            valid.push(voter);
        }
    );

    return { valid, invalid };
};
