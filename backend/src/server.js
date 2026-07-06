import Fastify from "fastify";
import cors from "@fastify/cors";

import multipart from '@fastify/multipart';
import { initDB } from "./db/initDB.js";
import { dropTable, addNewAdmin, addSuperAdmin, renameTable, dropAllTables } from "./db/dbQueries.js";

import { authRoute } from "./routes/admin/auth.route.js";
import { dashboardRoute } from "./routes/admin/dashboard.route.js";
import { votersRoute } from "./routes/admin/voters.route.js";
import { boothsRoute } from "./routes/admin/booths.route.js";
import { manageUsersRoute } from "./routes/admin/global/manageUsers.route.js";
import { adminWarRoomRoute } from "./routes/admin/warRoom.route.js";
import { mobileWarRoomRoute } from "./routes/mobile/warRoom.route.js";
import { adminsRoute } from "./routes/admin/admins.route.js";
import { adminProfileRoute } from "./routes/admin/adminProfile.route.js";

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

await fastify.register(multipart, {
    limits: {
        fileSize: 5 * 1024 * 1024,
    },
});;

fastify.register(authRoute, { prefix: "/api/admin/auth" });
fastify.register(dashboardRoute, { prefix: "/api/admin" });
fastify.register(votersRoute, { prefix: "/api/admin" });
fastify.register(boothsRoute, { prefix: "/api/admin" });
fastify.register(manageUsersRoute, { prefix: "/api/admin"})
fastify.register(adminsRoute, { prefix: "/api/admin" });
fastify.register(adminWarRoomRoute, { prefix: "/api/admin" });
fastify.register(adminProfileRoute, { prefix: "/api/admin" });

fastify.register(mobileWarRoomRoute, { prefix: "/api/mobile"})

const start = async () => {
    try {
        await initDB();
        /*await addSuperAdmin();
        await addNewAdmin();
        /*await renameTable();
        await dropTable();
        await dropAllTables();*/
        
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
