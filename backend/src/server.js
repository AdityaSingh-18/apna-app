import Fastify from "fastify";
import cors from "@fastify/cors";

import { initDB } from "./db/initDb.js";

import { dashboardRoute } from "./routes/dashboard.route.js";
import { warRoomRoute } from "./routes/warRoom.route.js";
import { votersRoute } from "./routes/voters.route.js";
import { boothsRoute } from "./routes/booths.route.js";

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

fastify.register(dashboardRoute, { prefix: "/api" });
fastify.register(warRoomRoute, { prefix: "/api" });
fastify.register(votersRoute, { prefix: "/api" });
fastify.register(boothsRoute, { prefix: "/api" });

const start = async () => {
    try {
        await initDB();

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

