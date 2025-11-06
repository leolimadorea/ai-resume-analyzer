import * as admin from 'firebase-admin'

let app: admin.app.App | null = null

export function getFirebase() {
  if (app) return app
  const projectId = process.env.FIREBASE_PROJECT_ID
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL
  let privateKey = process.env.FIREBASE_PRIVATE_KEY
  const storageBucket = process.env.FIREBASE_STORAGE_BUCKET

  if (!projectId || !clientEmail || !privateKey || !storageBucket) {
    // Not configured; return null for optional storage.
    return null
  }

  // Handle escaped newlines
  if (privateKey.includes('\n')) {
    privateKey = privateKey.replace(/\\n/g, '\n')
  }

  app = admin.initializeApp({
    credential: admin.credential.cert({
      projectId,
      clientEmail,
      privateKey,
    } as admin.ServiceAccount),
    storageBucket,
  })
  return app
}
