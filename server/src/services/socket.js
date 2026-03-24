let ioInstance = null;

export const setSocketServer = (io) => {
  ioInstance = io;
};

export const getSocketServer = () => ioInstance;

export const emitToMeetingRoom = (meetingId, event, payload) => {
  if (!ioInstance) return;
  ioInstance.to(`meeting:${meetingId}`).emit(event, payload);
};
