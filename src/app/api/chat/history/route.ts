import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Chat from '@/models/Chat';
import { getSession } from '@/lib/auth';

export async function GET(req: Request) {
    const session = await getSession();
    if (!session || !session.user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        await dbConnect();
        const { searchParams } = new URL(req.url);
        const chatId = searchParams.get('id');

        // If chatId is provided, return specific chat with messages
        if (chatId) {
            const chat = await Chat.findOne({ _id: chatId, userId: session.user.id });
            if (!chat) {
                return NextResponse.json({ error: 'Chat not found' }, { status: 404 });
            }
            return NextResponse.json({ chat });
        }

        // Otherwise, return all chats (metadata only)
        const chats = await Chat.find({ userId: session.user.id })
            .select('title createdAt updatedAt')
            .sort({ updatedAt: -1 });

        return NextResponse.json({ chats });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch history' }, { status: 500 });
    }
}

export async function DELETE(req: Request) {
    const session = await getSession();
    if (!session || !session.user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { searchParams } = new URL(req.url);
        const chatId = searchParams.get('id');

        await dbConnect();

        if (chatId) {
            await Chat.deleteOne({ _id: chatId, userId: session.user.id });
            return NextResponse.json({ message: 'Chat deleted' });
        } else {
            // Delete All
            await Chat.deleteMany({ userId: session.user.id });
            return NextResponse.json({ message: 'All history cleared' });
        }

    } catch (error) {
        return NextResponse.json({ error: 'Failed to delete' }, { status: 500 });
    }
}
