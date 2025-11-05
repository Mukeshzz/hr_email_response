export const getEmailTemplate = (status, name, position) => {
  const templates = {
    Selected: `Dear ${name},

We are pleased to inform you that you have been selected for the position of ${position}.

Please reply to this email to confirm your acceptance.

Best regards,
HR Team`,
    Rejected: `Dear ${name},

Thank you for applying for the position of ${position}.

We regret to inform you that we have decided to move forward with other candidates.

Best regards,
HR Team`,
  };

  return templates[status] || "";
};
