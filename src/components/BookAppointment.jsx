import OnlineAppointmentForm from "../components/OnlineAppointmentForm";

export default function BookAppointment() {
  return (
    <div className="p-10">
      <OnlineAppointmentForm
        onSubmit={(data) => {
          console.log("Patient Appointment:", data);
        }}
      />
    </div>
  );
}
