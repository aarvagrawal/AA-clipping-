export function StatusBadge({
  status
}: {
  status: "pending" | "verified" | "rejected";
}) {
  const styles = {
    pending: "bg-warning/10 text-warning border-warning/25",
    verified: "bg-success/10 text-success border-success/25",
    rejected: "bg-danger/10 text-danger border-danger/25"
  }[status];

  const label = {
    pending: "Pending",
    verified: "Verified",
    rejected: "Rejected"
  }[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1
                  rounded-full text-xs font-medium border ${styles}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
}
