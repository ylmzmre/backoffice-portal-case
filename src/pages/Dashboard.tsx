import { useState } from "react";
import { Header } from "../components/layaout/Header";
import { Modal } from "../components/ui/Modal";
import { ShiftCalendar } from "../features/shifts/components/ShiftCalendar";
import { ShiftForm } from "../features/shifts/components/ShiftForm";
import { ShiftHistory } from "../features/shifts/components/ShiftHistory";
import { useShifts } from "../features/shifts/hooks/useShifts";
import { LoadingSpinner } from "../components/ui/LoadingSpinner";
import { useDashboardLogic } from "../features/shifts/hooks/useDashboardLogic";

const MOCK_USERS = [
  { id: "u1", name: "Ahmet Yılmaz", role: "staff" },
  { id: "u2", name: "Ayşe Demir", role: "admin" },
  { id: "u3", name: "Mehmet Kaya", role: "staff" },
  { id: "u4", name: "Zeynep Çelik", role: "staff" },
];

const Dashboard = () => {
  const [currentUser, setCurrentUser] = useState(MOCK_USERS[0]);
  const { shifts, addShift, updateShift, isLoading } = useShifts();

  const {
    calendarShifts,
    selectedEvent,
    isModalOpen,
    handleDateSelect,
    handleEventClick,
    handleFormSubmit,
    handleCancelShift,
    closeModal,
  } = useDashboardLogic(shifts, currentUser, addShift, updateShift);

  if (isLoading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen bg-slate-50">
      <Header users={MOCK_USERS} currentUser={currentUser} onUserChange={setCurrentUser} />

      <main className="p-8 max-w-[1500px] mx-auto space-y-12">
        <ShiftCalendar
          shifts={calendarShifts}
          currentUserId={currentUser.id}
          isAdmin={currentUser.role === "admin"}
          onDateSelect={handleDateSelect}
          onEventClick={handleEventClick}
        />
        <ShiftHistory shifts={shifts} isAdmin={currentUser.role === "admin"} currentUserId={currentUser.id} />
      </main>

      <Modal isOpen={isModalOpen} onClose={closeModal}>
        <ShiftForm
          initialData={selectedEvent || {}}
          users={MOCK_USERS}
          isAdmin={currentUser.role === "admin"}
          onSubmit={handleFormSubmit}
          onCancel={closeModal}
          onCancelShift={handleCancelShift}
        />
      </Modal>
    </div>
  );
};

export default Dashboard;
