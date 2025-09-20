const NotificationService = require("../services/NotificationService");
const service = new NotificationService();

exports.list = (req, res) => {
  res.status(200).json(service.list());
};

exports.getByTicketId = (req, res) => {
  const { id } = req.params;
  const notifications = service.getByTicketId(id);

  if (notifications.length === 0) {
    return res.status(404).json({ message: "No hay notificaciones para este ticket" });
  }

  res.status(200).json(notifications);
};

