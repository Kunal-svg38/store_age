"use server"

import { Account, Avatars, Client, Databases, Storage } from "node-appwrite"
import { appwriteConfig } from "./config"
import { cookies } from "next/headers"

export const createSessionClient = async () => {
    const client = new Client()
        .setEndpoint(appwriteConfig.endpointUrl)
        .setProject(appwriteConfig.projectId)

    try {
        const session = (await cookies()).get("appwrite-session");

        if (session && session.value) {
        client.setSession(session.value);
        }
    } catch (error) {
        console.log("No session found");
    }
    return {
        get account(){
            return new Account(client)
        },
        get databases() {
            return new Databases(client)
        }
    }
}

export const createAdminClient = async () => {
    const client = new Client()
        .setEndpoint(appwriteConfig.endpointUrl)
        .setProject(appwriteConfig.projectId)
        .setKey(appwriteConfig.secretkey)

    return {
        get account(){
            return new Account(client)
        },
        get databases() {
            return new Databases(client)
        },
        get storage(){
            return new Storage(client)
        },
        get avatars(){
            return new Avatars(client)
        }
    }
}