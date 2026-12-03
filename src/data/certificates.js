export const CERTIFICATES = [
  {
    certificateNumber: '8135888',
    fullName: 'Adnan Haider',
    courseName: 'Level 3 Award in Environmental Management',
    date: '12-03-2019',
    atp: 'HSE Academy Pvt Ltd.',
  },
]

export function verifyCertificate(fullName, certificateNumber) {
  const normalizedName = fullName.trim().toLowerCase().replace(/\s+/g, ' ')
  const normalizedCert = certificateNumber.trim().toLowerCase()

  if (!normalizedName || !normalizedCert) {
    return null
  }

  return (
    CERTIFICATES.find(
      (record) =>
        record.fullName.toLowerCase() === normalizedName &&
        record.certificateNumber.toLowerCase() === normalizedCert,
    ) || null
  )
}

