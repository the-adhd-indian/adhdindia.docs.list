import { render, screen } from '@testing-library/react'
import DoctorCard from '../src/components/home/DoctorCard'
import { Doctor } from '../src/lib/api'

// Mock Lucide icons
jest.mock('lucide-react', () => ({
  Star: () => <span>Star</span>,
  MapPin: () => <span>MapPin</span>,
  Stethoscope: () => <span>Stethoscope</span>,
  Phone: () => <span>Phone</span>,
  Quote: () => <span>Quote</span>,
  Loader2: () => <span>Loader2</span>
}));

const mockDoctor: Doctor = {
  id: '1',
  mhpid: '123',
  name: 'Dr. Test',
  profession: 'Psychiatrist',
  city: 'New York',
  contact: '123-456-7890',
  mode: 'In-Person',
  reviewCount: 5,
  raw: []
}

describe('DoctorCard', () => {
  it('renders doctor information correctly', () => {
    // Provide empty reviews array to fix slice error
    render(<DoctorCard doctor={mockDoctor} reviews={[]} onAddReview={() => {}} onUpdateInfo={() => {}} />)

    expect(screen.getByText('Dr. Test')).toBeInTheDocument()
    expect(screen.getByText('Psychiatrist')).toBeInTheDocument()
    expect(screen.getByText('New York')).toBeInTheDocument()
  })
})
