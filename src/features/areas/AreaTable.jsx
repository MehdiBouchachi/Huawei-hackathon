import Spinner from "../../ui/Spinner";
import Table from "../../ui/Table";
import Empty from "../../ui/Empty";
import { useAreas } from "./useAreas";
import AreaRow from "./AreaRow";

function AreaTable() {
  const { isLoading, areas } = useAreas();

  if (isLoading) return <Spinner />;
  if (!areas?.length) return <Empty resourceName="areas" />;

  return (
    <Table columns="0.6fr 1.8fr 2fr 1fr 1fr 1fr">
      <Table.Header>
        <div></div>
        <div>Area</div>
        <div>Description</div>
        <div>Surface</div>
        <div>Location</div>
        <div></div>
      </Table.Header>

      <Table.Body
        data={areas}
        render={(area) => <AreaRow area={area} key={area.id} />}
      />
    </Table>
  );
}

export default AreaTable;
