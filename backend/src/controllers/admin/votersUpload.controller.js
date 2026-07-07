import {
    parseExcelBuffer,
    validateRows,
} from "../../services/admin/votersUpload.service.js";

import {
    getDuplicateVoters,
    uploadVoters,
} from "../../services/admin/voters.service.js";

export const previewVotersUploadController = async (
    req,
    res
) => {
    try {
        const { userId } = req.query;
        const file = await req.file();

        if (!file) {
            return res.code(400).send({
                success: false,
                message: "File is required",
            });
        }

        const buffer = await file.toBuffer();

        const rows = parseExcelBuffer(buffer);

        const {
            valid,
            invalid,
        } = validateRows(rows);

        const duplicatesInDb = await getDuplicateVoters(
            valid,
            userId
        );

        const duplicateKeys = new Set(
            duplicatesInDb.map(
                voter =>
                    `${voter.name}|${voter.contact}`
            )
        );

        const duplicates = valid.filter(
            voter =>
                duplicateKeys.has(
                    `${voter.name}|${voter.contact}`
                )
        );

        const uploadable = valid.filter(
            voter =>
                !duplicateKeys.has(
                    `${voter.name}|${voter.contact}`
                )
        );

        return res.send({
            success: true,
            result: {
                total: rows.length,
                validCount: valid.length,
                invalidCount: invalid.length,
                duplicateCount: duplicates.length,
                uploadableCount: uploadable.length,
                invalid,
                duplicates,
                uploadable,
            },
        });
    }
    catch (err) {
        console.error(err);

        return res.code(500).send({
            success: false,
            message: err.message || "Failed to process file",
        });
    }
};

export const uploadVotersController = async (
    req,
    res
) => {
    try {
        const { userId } = req.query;
        const voters = req.body;

        if (!Array.isArray(voters) || voters.length === 0) {
            return res.code(400).send({
                success: false,
                message: "No voters provided",
            });
        }

        // Find DB duplicates
        const duplicatesInDb = await getDuplicateVoters(
            voters,
            userId
        );

        const duplicateKeys = new Set(
            duplicatesInDb.map(
                v => `${v.name}|${v.contact}`
            )
        );

        // Split uploadable + duplicates
        const uploadable = [];
        const duplicates = [];

        for (const voter of voters) {
            const key = `${voter.name}|${voter.contact}`;

            if (duplicateKeys.has(key)) {
                duplicates.push(voter);
            } 
            else {
                uploadable.push(voter);
            }
        }

        // If nothing to insert
        if (uploadable.length === 0) {
            return res.send({
                success: true,
                result: {
                    inserted: 0,
                    skipped: voters.length,
                    duplicates,
                    uploadable: [],
                },
            });
        }

        // Insert only clean data
        const inserted = await uploadVoters(
            uploadable,
            userId
        );

        return res.send({
            success: true,
            result: {
                inserted,
                skipped: voters.length - inserted,
                duplicates,
                uploadableCount: uploadable.length,
            },
        });
    }
    catch (err) {
        console.error(err);

        return res.code(500).send({
            success: false,
            message: err.message || "Upload failed",
        });
    }
};
