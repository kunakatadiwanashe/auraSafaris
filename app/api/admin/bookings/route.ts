import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import dbConnect from '@/lib/db'
import Booking from '@/lib/models/Booking'

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions)

  if (!session || session.user.role !== 'admin') {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    )
  }

  await dbConnect()

  const bookings = await Booking.find({ userId: { $exists: true, $ne: null } })
    .populate('userId', '_id name email')
    .sort({ createdAt: -1 })

  const transformedBookings = bookings.map(booking => {
    const obj = booking.toObject()
    return {
      id: obj._id.toString(),
      userId: undefined,
      user: obj.userId ? {
        id: (obj.userId as any)._id.toString(),
        name: (obj.userId as any).name,
        email: (obj.userId as any).email
      } : null,
      bookingDate: obj.bookingDate,
      service: obj.service,
      status: obj.status,
      adminNotes: obj.adminNotes,
      createdAt: obj.createdAt
    }
  }).filter(booking => booking.user !== null)

  return NextResponse.json({ bookings: transformedBookings })
}
