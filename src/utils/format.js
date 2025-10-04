import { format, formatDistanceToNow, parseISO } from 'date-fns'

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
}

export const formatDate = (dateString) => {
  return format(parseISO(dateString), 'MMM dd, yyyy')
}

export const formatDateTime = (dateString) => {
  return format(parseISO(dateString), 'MMM dd, yyyy HH:mm')
}

export const formatRelativeTime = (dateString) => {
  return formatDistanceToNow(parseISO(dateString), { addSuffix: true })
}

export const formatPercentage = (value) => {
  return `${Math.round(value)}%`
}