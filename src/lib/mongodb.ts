import { MongoClient, Db } from 'mongodb'

const globalForMongo = globalThis as typeof globalThis & {
  _mongoClientPromise?: Promise<MongoClient>
  _mongoLastFailAt?: number
  _mongoLastWarnAt?: number
}

const FAIL_COOLDOWN_MS = 30_000 // Don't block every request for 8s while Atlas IP is blocked

export function getMongoUri(): string | null {
  const uri = process.env.MONGODB_URI?.trim()
  if (!uri || uri.includes('<username>') || uri.includes('<password>')) {
    return null
  }
  return uri
}

export function getDbName(): string {
  return process.env.MONGODB_DB_NAME?.trim() || 'portfolio'
}

export async function getMongoClient(): Promise<MongoClient | null> {
  const uri = getMongoUri()
  if (!uri) return null

  const now = Date.now()
  if (globalForMongo._mongoLastFailAt && now - globalForMongo._mongoLastFailAt < FAIL_COOLDOWN_MS) {
    return null
  }

  if (!globalForMongo._mongoClientPromise) {
    const client = new MongoClient(uri, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      tls: true,
      family: 4,
    })
    globalForMongo._mongoClientPromise = client.connect().then((connected) => {
      globalForMongo._mongoLastFailAt = undefined
      return connected
    }).catch((err) => {
      globalForMongo._mongoClientPromise = undefined
      globalForMongo._mongoLastFailAt = Date.now()

      const msg = err instanceof Error ? err.message : String(err)
      if (!globalForMongo._mongoLastWarnAt || now - globalForMongo._mongoLastWarnAt > FAIL_COOLDOWN_MS) {
        globalForMongo._mongoLastWarnAt = now
        if (msg.includes('alert number 80') || msg.includes('ERR_SSL_TLSV1_ALERT_INTERNAL_ERROR')) {
          console.warn(
            '[mongodb] Atlas TLS handshake rejected (SSL alert 80). Add your IP in MongoDB Atlas → Network Access. Using local fallback until connected.'
          )
        } else {
          console.warn(`[mongodb] Connection unavailable (${msg}). Using local fallback until connected.`)
        }
      }
      return null as unknown as MongoClient
    })
  }

  const client = await globalForMongo._mongoClientPromise
  return client || null
}

export async function getDb(): Promise<Db | null> {
  const client = await getMongoClient()
  if (!client) return null
  return client.db(getDbName())
}
