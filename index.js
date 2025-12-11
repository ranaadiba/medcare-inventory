const mongoose = require('mongoose');

// Connect to local MongoDB
mongoose.connect('mongodb://localhost:27017/medcare_inventory', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ Connected to MongoDB'))
.catch(err => console.error('❌ Connection error:', err));


const patientSchema = new mongoose.Schema({
  patient_id: String,
  name: String,
  age: Number,
  medicine_ids: [String]
});
const Patient = mongoose.model('Patient', patientSchema);

const medicineSchema = new mongoose.Schema({
  medicine_id: String,
  name: String,
  stock: Number,
  price: Number
});
const Medicine = mongoose.model('Medicine', medicineSchema);

const doctorSchema = new mongoose.Schema({
  doctor_id: String,
  name: String,
  patient_ids: [String]
});
const Doctor = mongoose.model('Doctor', doctorSchema);

const appointmentSchema = new mongoose.Schema({
  appointment_id: String,
  patient_id: String,
  doctor_id: String,
  date: String,
  time: String,
  reason: String
});
const Appointment = mongoose.model('Appointment', appointmentSchema);

const staffSchema = new mongoose.Schema({
  staff_id: String,
  name: String,
  role: String,
  shift: String,
  contact: String
});
const Staff = mongoose.model('Staff', staffSchema);

// ----------------------
// Insert Many Documents
// ----------------------

async function insertAll() {
  await Patient.insertMany([
    { patient_id: "P001", name: "Anita Sharma", age: 34, medicine_ids: ["M001", "M002"] },
    { patient_id: "P002", name: "Ravi Verma", age: 45, medicine_ids: ["M003"] },
    { patient_id: "P003", name: "Sneha Rao", age: 29, medicine_ids: ["M001", "M004"] },
    { patient_id: "P004", name: "Amit Singh", age: 52, medicine_ids: ["M005"] },
    { patient_id: "P005", name: "Kavita Joshi", age: 38, medicine_ids: ["M002", "M006"] },
    { patient_id: "P006", name: "Farhan Ali", age: 31, medicine_ids: ["M007"] },
    { patient_id: "P007", name: "Neha Desai", age: 27, medicine_ids: ["M003", "M004"] }
  ]);

  await Medicine.insertMany([
    { medicine_id: "M001", name: "Paracetamol", stock: 100, price: 2.5 },
    { medicine_id: "M002", name: "Amoxicillin", stock: 50, price: 5.0 },
    { medicine_id: "M003", name: "Ibuprofen", stock: 75, price: 3.0 },
    { medicine_id: "M004", name: "Cetirizine", stock: 120, price: 1.5 },
    { medicine_id: "M005", name: "Azithromycin", stock: 60, price: 4.5 },
    { medicine_id: "M006", name: "Metformin", stock: 90, price: 6.0 },
    { medicine_id: "M007", name: "Omeprazole", stock: 110, price: 3.5 }
  ]);

  await Doctor.insertMany([
    { doctor_id: "D001", name: "Dr. Rajiv Menon", patient_ids: ["P001", "P003"] },
    { doctor_id: "D002", name: "Dr. Neha Kapoor", patient_ids: ["P002", "P005"] },
    { doctor_id: "D003", name: "Dr. Arvind Rao", patient_ids: ["P004"] },
    { doctor_id: "D004", name: "Dr. Meera Jain", patient_ids: ["P006", "P007"] },
    { doctor_id: "D005", name: "Dr. Sanjay Patel", patient_ids: ["P001", "P005"] },
    { doctor_id: "D006", name: "Dr. Priya Nair", patient_ids: ["P003", "P006"] },
    { doctor_id: "D007", name: "Dr. Vikram Sinha", patient_ids: ["P002", "P004"] }
  ]);

  await Appointment.insertMany([
    { appointment_id: "AP001", patient_id: "P001", doctor_id: "D001", date: "2025-11-12", time: "10:30 AM", reason: "Fever" },
    { appointment_id: "AP002", patient_id: "P002", doctor_id: "D002", date: "2025-11-13", time: "11:00 AM", reason: "Back pain" },
    { appointment_id: "AP003", patient_id: "P003", doctor_id: "D001", date: "2025-11-14", time: "09:00 AM", reason: "Allergy" },
    { appointment_id: "AP004", patient_id: "P004", doctor_id: "D003", date: "2025-11-15", time: "02:00 PM", reason: "Chest pain" },
    { appointment_id: "AP005", patient_id: "P005", doctor_id: "D002", date: "2025-11-16", time: "01:30 PM", reason: "Diabetes check" },
    { appointment_id: "AP006", patient_id: "P006", doctor_id: "D004", date: "2025-11-17", time: "03:00 PM", reason: "Stomach ache" },
    { appointment_id: "AP007", patient_id: "P007", doctor_id: "D004", date: "2025-11-18", time: "04:00 PM", reason: "Headache" }
  ]);

  await Staff.insertMany([
    { staff_id: "S001", name: "Meena Joshi", role: "Nurse", shift: "Morning", contact: "9876543210" },
    { staff_id: "S002", name: "Arjun Patel", role: "Receptionist", shift: "Evening", contact: "9123456789" },
    { staff_id: "S003", name: "Sunita Rao", role: "Pharmacist", shift: "Morning", contact: "9988776655" },
    { staff_id: "S004", name: "Rakesh Mehta", role: "Cleaner", shift: "Night", contact: "8899001122" },
    { staff_id: "S005", name: "Neelam Shah", role: "Lab Technician", shift: "Day", contact: "7766554433" },
    { staff_id: "S006", name: "Vikram Das", role: "Security", shift: "Night", contact: "6655443322" },
    { staff_id: "S007", name: "Asha Iyer", role: "Admin Assistant", shift: "Day", contact: "7788990011" }
  ]);

  console.log('All documents inserted');
}

//insertAll();


async function createDocuments() {
  await Patient.create({ patient_id: "P009", name: "Rohan Das", age: 50, medicine_ids: ["M001", "M003"] });
  await Medicine.create({ medicine_id: "M008", name: "Dolo 650", stock: 200, price: 2.0 });
  await Doctor.create({ doctor_id: "D008", name: "Dr. Kavita Rao", patient_ids: ["P009"] });
  await Appointment.create({ appointment_id: "AP008", patient_id: "P009", doctor_id: "D008", date: "2025-11-20", time: "10:00 AM", reason: "Cold" });
  await Staff.create({ staff_id: "S008", name: "Ramesh Kumar", role: "Ward Boy", shift: "Night", contact: "9001234567" });
  console.log("Documents created");
}


async function readDocuments() {
  const patients = await Patient.find();
  const medicines = await Medicine.find();
  const doctors = await Doctor.find();
  const appointments = await Appointment.find();
  const staffs = await Staff.find();

  console.log("Patients:", patients);
  console.log("Medicines:", medicines);
  console.log("Doctors:", doctors);
  console.log("Appointments:", appointments);
  console.log("Staffs:", staffs);
}


async function updateDocuments() {
  await Patient.updateOne({ patient_id: "P009" }, { $set: { age: 51 } });
  await Medicine.updateOne({ medicine_id: "M008" }, { $set: { stock: 180 } });
  await Doctor.updateOne({ doctor_id: "D008" }, { $push: { patient_ids: "P001" } });
  await Appointment.updateOne({ appointment_id: "AP008" }, { $set: { time: "11:00 AM" } });
  await Staff.updateOne({ staff_id: "S008" }, { $set: { shift: "Evening" } });
  console.log(" Documents updated");
}

async function deleteDocuments() {
  await Patient.deleteOne({ patient_id: "P009" });
  await Medicine.deleteOne({ medicine_id: "M008" });
  await Doctor.deleteOne({ doctor_id: "D008" });
  await Appointment.deleteOne({ appointment_id: "AP008" });
  await Staff.deleteOne({ staff_id: "S008" });
  console.log("🗑️ Documents deleted");
}

async function runAllCRUD() {
  await createDocuments();
  await readDocuments();
  await updateDocuments();
  await readDocuments(); // confirm updates
  await deleteDocuments();
  await readDocuments(); // confirm deletions
}

//runAllCRUD();

async function main() {
  try {
    await insertAll();
    await runAllCRUD();
    console.log("All operations completed successfully");
    mongoose.connection.close(); // optional cleanup
  } catch (err) {
    console.error("Error during execution:", err);
  }
}

main();
