export const appointmentsKeys = {
  all: ['appointments'],
  lists: (filters = {}) => [...appointmentsKeys.all, 'list', filters],
  detail: (id) => [...appointmentsKeys.all, 'detail', id]
};

export const clientsKeys = {
  all: ['clients'],
  lists: (filters = {}) => [...clientsKeys.all, 'list', filters],
  detail: (id) => [...clientsKeys.all, 'detail', id]
};

export default { appointmentsKeys, clientsKeys };
