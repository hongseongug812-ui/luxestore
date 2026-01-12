// ========================================
// MongoDB Connection Utility
// LuxeStore Database Integration
// ========================================

import mongoose from 'mongoose';

// 환경 변수에서 MongoDB URI 가져오기 (기본값: localhost)
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/luxestore';

// 전역 변수로 연결 상태 캐싱 (Next.js Hot Reload 대응)
declare global {
    // eslint-disable-next-line no-var
    var mongooseCache: {
        conn: typeof mongoose | null;
        promise: Promise<typeof mongoose> | null;
    };
}

const cached = global.mongooseCache || { conn: null, promise: null };

if (!global.mongooseCache) {
    global.mongooseCache = cached;
}

/**
 * MongoDB 데이터베이스에 연결합니다.
 * 이미 연결되어 있으면 기존 연결을 재사용합니다.
 */
export async function connectDB(): Promise<typeof mongoose> {
    // 이미 연결된 경우 재사용
    if (cached.conn) {
        return cached.conn;
    }

    // 연결 중인 Promise가 있으면 대기
    if (!cached.promise) {
        const options = {
            bufferCommands: true,
            maxPoolSize: 10,
        };

        cached.promise = mongoose.connect(MONGODB_URI, options).then((mongoose) => {
            console.log('✅ MongoDB 연결 성공:', MONGODB_URI.split('@').pop() || 'localhost');
            return mongoose;
        }).catch((error) => {
            console.error('❌ MongoDB 연결 실패:', error.message);
            cached.promise = null;
            throw error;
        });
    }

    cached.conn = await cached.promise;
    return cached.conn;
}

/**
 * MongoDB 연결 해제
 */
export async function disconnectDB(): Promise<void> {
    if (cached.conn) {
        await mongoose.disconnect();
        cached.conn = null;
        cached.promise = null;
        console.log('🔌 MongoDB 연결 해제됨');
    }
}

export default connectDB;
