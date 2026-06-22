import Fastify from "fastify";
import cors from "@fastify/cors";

import multipart from '@fastify/multipart';
import { initDB } from "./db/initDB.js";

import { authRoute } from "./routes/auth.route.js";
import { dashboardRoute } from "./routes/dashboard.route.js";
import { warRoomRoute } from "./routes/warRoom.route.js";
import { votersRoute } from "./routes/voters.route.js";
import { boothsRoute } from "./routes/booths.route.js";
/* import { addNewAdmin, addSuperAdmin } from "./db/dbQueries.js";*/

const fastify = Fastify({
    logger: false,
});

await fastify.register(cors, {
    origin: true,
    methods: [
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE",
        "OPTIONS",
    ],
    allowedHeaders: [
        "Content-Type",
        "Authorization",
    ],
});

await fastify.register(multipart);

fastify.register(authRoute, { prefix: "/api/auth" });
fastify.register(dashboardRoute, { prefix: "/api" });
fastify.register(warRoomRoute, { prefix: "/api" });
fastify.register(votersRoute, { prefix: "/api" });
fastify.register(boothsRoute, { prefix: "/api" });

const start = async () => {
    try {
        await initDB();
        /* await addSuperAdmin();
        await addNewAdmin();*/

        await fastify.listen({
            port: 3000,
            host: "0.0.0.0",
        });

        console.log("Server running");
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

start();

