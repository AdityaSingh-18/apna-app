import {
    loginAdmin,
    checkInvitation,
    registerAdmin,
} from '../../services/admin/auth.service.js';

export const checkInvitationController = async (req, res) => {
    try {
        const result = await checkInvitation(req.body.email);

        return res.send({
            success: true,
            result,
        });

    }
    catch (err) {
        console.error(err);

        return res.code(400).send({
            success: false,
            message: err.message,
        });
    }
};

export const registerController = async (req, res) => {
    try {
        const parts = req.parts();

        const data = {};
        let profileImage = null;

        for await (const part of parts) {
            if (part.type === 'file') {
                const buffer = await part.toBuffer();

                profileImage =
                    `data:${part.mimetype};base64,${buffer.toString('base64')}`;
            }
            else {
                data[part.fieldname] = part.value;
            }
        }
        console.log(data);

        const result = await registerAdmin({
            ...data,
            profileImage,
        });

        return res.code(201).send({
            success: true,
            result,
        });
    }
    catch (err) {
        console.error(err);

        return res.code(400).send({
            success: false,
            message: err.message,
        });
    }
};

export const loginController = async (req, res) => {
    try {
        const result = await loginAdmin(req.body);

        return res.send({
            success: true,
            result,
        });
    }
    catch (err) {
        console.error(err);
        
        return res.code(400).send({
            success: false,
            message: err.message,
        });
    }
};
