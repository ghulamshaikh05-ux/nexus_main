import React, { useState } from 'react';
import ReactCalendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { Card, CardBody, CardHeader } from './Card';
import { Button } from './Button';
import { Badge } from './Badge';
import { Calendar as CalendarIcon, Clock, Users } from 'lucide-react';

interface Meeting {
  id: string;
  title: string;
  date: Date;
  time: string;
  participants: string[];
  type: 'meeting' | 'call' | 'presentation';
}

export const Calendar: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [meetings, setMeetings] = useState<Meeting[]>([
    {
      id: '1',
      title: 'Investor Pitch Meeting',
      date: new Date(),
      time: '10:00 AM',
      participants: ['John Doe', 'Jane Smith'],
      type: 'meeting'
    },
    {
      id: '2',
      title: 'Video Call with Investor',
      date: new Date(Date.now() + 86400000), // Tomorrow
      time: '2:00 PM',
      participants: ['Bob Johnson'],
      type: 'call'
    }
  ]);

  const selectedDateMeetings = meetings.filter(meeting =>
    meeting.date.toDateString() === selectedDate.toDateString()
  );

  const handleScheduleMeeting = () => {
    // Mock scheduling - in real app, this would open a modal/form
    const newMeeting: Meeting = {
      id: Date.now().toString(),
      title: 'New Meeting',
      date: selectedDate,
      time: '3:00 PM',
      participants: ['New Participant'],
      type: 'meeting'
    };
    setMeetings([...meetings, newMeeting]);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-medium text-gray-900">Meeting Calendar</h2>
        <Button onClick={handleScheduleMeeting} leftIcon={<CalendarIcon size={18} />}>
          Schedule Meeting
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Calendar */}
        <Card>
          <CardHeader>
            <h3 className="text-md font-medium text-gray-900">Calendar</h3>
          </CardHeader>
          <CardBody>
            <ReactCalendar
              onChange={(value) => setSelectedDate(value as Date)}
              value={selectedDate}
              className="w-full border-none"
            />
          </CardBody>
        </Card>

        {/* Meetings for selected date */}
        <Card>
          <CardHeader>
            <h3 className="text-md font-medium text-gray-900">
              Meetings on {selectedDate.toDateString()}
            </h3>
          </CardHeader>
          <CardBody>
            {selectedDateMeetings.length > 0 ? (
              <div className="space-y-4">
                {selectedDateMeetings.map(meeting => (
                  <div key={meeting.id} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{meeting.title}</h4>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                          <div className="flex items-center gap-1">
                            <Clock size={16} />
                            {meeting.time}
                          </div>
                          <div className="flex items-center gap-1">
                            <Users size={16} />
                            {meeting.participants.length} participants
                          </div>
                        </div>
                        <div className="mt-2">
                          <Badge
                            variant={meeting.type === 'meeting' ? 'primary' : 'secondary'}
                            size="sm"
                          >
                            {meeting.type}
                          </Badge>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        Join
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <CalendarIcon size={48} className="mx-auto text-gray-400 mb-4" />
                <p className="text-gray-600">No meetings scheduled for this date</p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-4"
                  onClick={handleScheduleMeeting}
                >
                  Schedule One
                </Button>
              </div>
            )}
          </CardBody>
        </Card>
      </div>
    </div>
  );
};
