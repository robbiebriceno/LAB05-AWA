const TicketService = require("../services/TicketService");
const service = new TicketService();

exports.create = (req, res) => {
  const ticket = service.createTicket(req.body);
  res.status(201).json(ticket);
};

exports.list = (req, res) => {
  const { page = 1, limit = 5 } = req.query;

  const tickets = service.list();
  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;

  const paginated = tickets.slice(startIndex, endIndex);

  res.status(200).json({
    page: Number(page),
    limit: Number(limit),
    total: tickets.length,
    data: paginated
  });
};

exports.assign = (req, res) => {
  const { id } = req.params;
  const { user } = req.body;
  const ticket = service.assignTicket(id, user);
  if (!ticket) return res.status(404).json({ error: "Ticket no encontrado" });
  res.status(200).json(ticket);
};

exports.changeStatus = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const ticket = service.changeStatus(id, status);
  if (!ticket) return res.status(404).json({ error: "Ticket no encontrado" });
  res.status(200).json(ticket);
};

exports.delete = (req, res) => {
  try {
    service.deleteTicket(req.params.id);
    res.json({ message: "Ticket eliminado correctamente" });
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
}

exports.getNotifications = (req, res) => {
  const { id } = req.params;
  const notifications = service.notificationService.getByTicketId(id);

  if (!notifications || notifications.length === 0) {
    return res.status(404).json({ message: "No hay notificaciones para este ticket" });
  }

  res.status(200).json(notifications);
};
