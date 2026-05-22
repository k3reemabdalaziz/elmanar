import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

interface MedicalBooking {
  id: string;
  serviceId: string;
  appointmentDate: string;
  appointmentSlot: string;
  patientName: string;
  patientPhone: string;
  patientAddress: string;
  patientNotes?: string;
  status: 'pending' | 'doctor_review' | 'staff_assigned' | 'active' | 'completed' | 'cancelled';
  createdAt: string;
  staffName?: string;
}

const PORT = 3000;
const DB_FILE = path.join(process.cwd(), "bookings.json");

// Helper to read DB
function readBookings(): MedicalBooking[] {
  try {
    if (!fs.existsSync(DB_FILE)) {
      // Create initial sample bookings
      const initialBookings: MedicalBooking[] = [
        {
          id: "ALM-2026-EG7734",
          serviceId: "specialized-nursing",
          appointmentDate: "2026-05-22",
          appointmentSlot: "09:00 ص - 12:00 م",
          patientName: "الحاج أحمد عبد الرحمن",
          patientPhone: "01095202588",
          patientAddress: "جمهورية مصر العربية، القاهرة، مصر الجديدة، شارع الثورة ٢٤",
          patientNotes: "بحاجة إلى غيار جروح وإشراف على الأنسولين يومياً بعد العملية الجراحية.",
          status: "staff_assigned",
          createdAt: new Date().toISOString(),
          staffName: "د. أيمن السويدي (استشاري العناية المنزلية)"
        },
        {
          id: "ALM-2026-EG4219",
          serviceId: "elderly-companion",
          appointmentDate: "2026-05-25",
          appointmentSlot: "04:00 م - 08:00 م",
          patientName: "الحاجة إسعاد مصطفى",
          patientPhone: "01123456789",
          patientAddress: "جمهورية مصر العربية، الجيزة، الدقي، شارع مصدق أمام صيدلية النور",
          patientNotes: "طلب رفيقة مقيمة نهارية لمرافقة الوالدة في الفترات الصباحية والمشورة الدوائية.",
          status: "doctor_review",
          createdAt: new Date().toISOString(),
          staffName: ""
        }
      ];
      fs.writeFileSync(DB_FILE, JSON.stringify(initialBookings, null, 2), "utf-8");
      return initialBookings;
    }
    const data = fs.readFileSync(DB_FILE, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading database file:", error);
    return [];
  }
}

// Helper to write DB
function writeBookings(bookings: MedicalBooking[]) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(bookings, null, 2), "utf-8");
  } catch (error) {
    console.error("Error writing database file:", error);
  }
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // API Endpoints
  app.get("/api/bookings", (req, res) => {
    const list = readBookings();
    res.json(list);
  });

  app.post("/api/bookings", (req, res) => {
    try {
      const { serviceId, appointmentDate, appointmentSlot, patientName, patientPhone, patientAddress, patientNotes } = req.body;
      
      if (!serviceId || !appointmentDate || !appointmentSlot || !patientName || !patientPhone || !patientAddress) {
        return res.status(400).json({ error: "Missing required booking fields (serviceId, appointmentDate, appointmentSlot, patientName, patientPhone, patientAddress)" });
      }

      const randomRef = 'ALM-2026-EG' + Math.floor(1000 + Math.random() * 9000);
      const newBooking: MedicalBooking = {
        id: randomRef,
        serviceId,
        appointmentDate,
        appointmentSlot,
        patientName,
        patientPhone,
        patientAddress,
        patientNotes: patientNotes || "",
        status: "pending",
        createdAt: new Date().toISOString(),
        staffName: ""
      };

      const currentList = readBookings();
      currentList.unshift(newBooking); // Put newest at start
      writeBookings(currentList);

      res.status(201).json({ success: true, booking: newBooking });
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to create booking" });
    }
  });

  app.put("/api/bookings/:id", (req, res) => {
    try {
      const { id } = req.params;
      const { status, staffName, patientNotes, patientAddress } = req.body;
      
      const currentList = readBookings();
      const index = currentList.findIndex(b => b.id === id);
      
      if (index === -1) {
        return res.status(444).json({ error: "Booking not found" });
      }

      const updated = { ...currentList[index] };
      if (status !== undefined) updated.status = status;
      if (staffName !== undefined) updated.staffName = staffName;
      if (patientNotes !== undefined) updated.patientNotes = patientNotes;
      if (patientAddress !== undefined) updated.patientAddress = patientAddress;

      currentList[index] = updated;
      writeBookings(currentList);

      res.json({ success: true, booking: updated });
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to update booking" });
    }
  });

  app.delete("/api/bookings/:id", (req, res) => {
    try {
      const { id } = req.params;
      const currentList = readBookings();
      const filtered = currentList.filter(b => b.id !== id);
      
      if (currentList.length === filtered.length) {
        return res.status(444).json({ error: "Booking not found" });
      }

      writeBookings(filtered);
      res.json({ success: true, message: "Booking deleted successfully" });
    } catch (err: any) {
      res.status(500).json({ error: err.message || "Failed to delete booking" });
    }
  });

  // Serve static UI assets or mount Vite hot-middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[AL MANAR BACKEND] Server running on http://localhost:${PORT}`);
  });
}

startServer();
