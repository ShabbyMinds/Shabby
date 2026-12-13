import { MongoClient } from "mongodb"

/**
 * One shared MongoDB client per server instance.
 * The connection string comes only from the MONGODB_URI environment variable (set in Vercel);
 * it is never in the code and never sent to the browser.
 */
const globalForMongo = globalThis as unknown as { _mongoClient?: Promise<MongoClient> }

export function getMongoClient(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI
  if (!uri) throw new Error("MONGODB_URI is not set")
  if (!globalForMongo._mongoClient) {
    globalForMongo._mongoClient = new MongoClient(uri, { maxPoolSize: 5 }).connect().catch((err) => {
      globalForMongo._mongoClient = undefined
      throw err
    })
  }
  return globalForMongo._mongoClient
}

export async function getDb() {
  const client = await getMongoClient()
  return client.db(process.env.MONGODB_DB || "shabbyminds")
}
