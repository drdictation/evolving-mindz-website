import { FEES, type FeeId } from '@/data/fees';

interface FeeTableProps {
  caption?: string;
  onlyIds?: readonly FeeId[];
}

export function FeeTable({
  caption = 'Session fees and cancellation terms (AUD)',
  onlyIds,
}: FeeTableProps) {
  const rows = onlyIds ? FEES.filter((fee) => onlyIds.includes(fee.id)) : FEES;

  return (
    <div
      tabIndex={0}
      role="region"
      aria-labelledby="fees-table-caption"
      className="table-wrapper"
    >
      <table className="fee-table">
        <caption id="fees-table-caption">{caption}</caption>
        <thead>
          <tr>
            <th scope="col">Appointment</th>
            <th scope="col">Minutes</th>
            <th scope="col">Fee (AUD)</th>
            <th scope="col">Under 24h notice</th>
            <th scope="col">Format</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((fee) => (
            <tr key={fee.id}>
              <th scope="row">
                {fee.service}
                <span className="fee-table-note">{fee.notes}</span>
              </th>
              <td className="fee-table-num">{fee.durationMinutes} min</td>
              <td className="fee-table-num">{fee.feeLabel}</td>
              <td className="fee-table-num">{fee.lateFeeLabel}</td>
              <td>{fee.formats}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
