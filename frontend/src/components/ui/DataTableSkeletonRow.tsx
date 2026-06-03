interface DataTableSkeletonRowProps {
  cols: number;
}

export const DataTableSkeletonRow = ({ cols }: DataTableSkeletonRowProps) => (
  <tr>
    {Array.from({ length: cols }).map((_, index) => (
      <td key={index} className="px-4 py-3">
        <div className="h-4 w-full animate-pulse rounded bg-zinc-200" />
      </td>
    ))}
  </tr>
);
