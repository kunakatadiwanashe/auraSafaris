import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import dbConnect from '@/lib/db'
import Booking from '@/lib/models/Booking'

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params
    const { status, adminNotes } = await request.json()

    await dbConnect()

    const booking = await Booking.findByIdAndUpdate(
      id,
      { status, adminNotes },
      { new: true }
    )

    if (!booking) {
      return NextResponse.json({ error: 'Booking not found' }, { status: 404 })
    }

    return NextResponse.json({
      booking: {
        id: booking._id.toString(),
        userId: booking.userId.toString(),
        bookingDate: booking.bookingDate,
        service: booking.service,
        status: booking.status,
        adminNotes: booking.adminNotes,
        createdAt: booking.createdAt,
        updatedAt: booking.updatedAt,
      }
    })
  } catch (error) {
    console.error('Error updating booking:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
