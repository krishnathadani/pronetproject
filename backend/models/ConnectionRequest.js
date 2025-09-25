import mongoose from "mongoose";

const ConnectionRequestSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  connectionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  statusAccepted: {
    type: Boolean,
    default: null, // pending request
  },
});

const ConnectionRequest = mongoose.model("ConnectionRequest", ConnectionRequestSchema);
export default ConnectionRequest;
