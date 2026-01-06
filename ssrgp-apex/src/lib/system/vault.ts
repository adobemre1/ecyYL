import { scryptSync, randomBytes, createCipheriv, createDecipheriv } from "crypto";

const ALGORITHM = 'aes-256-gcm';
const IV_LENGTH = 16;
const SALT_LENGTH = 64;

export interface EncryptedData {
    iv: string;
    content: string;
    tag: string;
    salt: string;
}

export class Vault {
    private static instance: Vault;

    // In a real app, this would be derived from a user password or OS keychain
    // For MVP "Maximum Performance", we simulate a session master key.
    private masterKey: Buffer | null = null;

    private constructor() { }

    public static getInstance() {
        if (!Vault.instance) Vault.instance = new Vault();
        return Vault.instance;
    }

    public generateKey(password: string): Buffer {
        const salt = randomBytes(SALT_LENGTH);
        const key = scryptSync(password, salt, 32);
        this.masterKey = key;
        return key; // return for storage if needed (careful!)
    }

    public encrypt(text: string, password?: string): EncryptedData {
        // Use provided password or fallback to session key logic (mocked for simplicity here)
        // For MVP, we'll derive a fresh key every time if password provided, 
        // ensuring "Data Sovereignty" (Key is not stored, only derived).

        if (!password && !this.masterKey) throw new Error("Vault Locked: No key provided");

        const salt = randomBytes(SALT_LENGTH);
        // Key derivation (expensive but secure)
        const key = password ? scryptSync(password, salt, 32) : this.masterKey!;
        const iv = randomBytes(IV_LENGTH);

        const cipher = createCipheriv(ALGORITHM, key, iv);
        let encrypted = cipher.update(text, 'utf8', 'hex');
        encrypted += cipher.final('hex');
        const tag = cipher.getAuthTag();

        return {
            iv: iv.toString('hex'),
            content: encrypted,
            tag: tag.toString('hex'),
            salt: salt.toString('hex')
        };
    }

    public decrypt(data: EncryptedData, password?: string): string {
        const salt = Buffer.from(data.salt, 'hex');
        const iv = Buffer.from(data.iv, 'hex');
        const tag = Buffer.from(data.tag, 'hex');

        const key = password ? scryptSync(password, salt, 32) : this.masterKey!;
        if (!key) throw new Error("Vault Locked");

        const decipher = createDecipheriv(ALGORITHM, key, iv);
        decipher.setAuthTag(tag);

        let decrypted = decipher.update(data.content, 'hex', 'utf8');
        decrypted += decipher.final('utf8');

        return decrypted;
    }
}

export const vault = Vault.getInstance();
