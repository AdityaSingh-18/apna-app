import {
    adminSignup,
    adminSignin,
    getCurrentAdmin,
} from "../controllers/auth.controller.js";

export async function authRoute(fastify) {

    fastify.post(
        "/signup",
        adminSignup,
    );

    fastify.post(
        "/signin",
        adminSignin,
    );

    fastify.get(
        "/me",
        {
            preHandler: async (request) => {
                await request.jwtVerify();
            },
        },
        getCurrentAdmin,
    );
}