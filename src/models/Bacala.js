import mongoose from "mongoose";

const bacalaSchema = new mongoose.Schema(
  {
    nom: {
      type: String,
      required: [true, "El nom es obligatori"],
    },
    origen: {
      type: String,
      required: [true, "L’origen es obligatori"],
    },
    tipus: {
      type: String,
      required: [true, "El tipus es obligatori"],
      enum: ["Salat", "Fresc", "Esqueixat", "Altres"], // Opcional: limita las opciones
    },
    descripcio: {
      type: String,
      required: [true, "La descripció es obligatòria"],
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("Bacala", bacalaSchema);
