import Heading from "../ui/Heading";
import Row from "../ui/Row";
import AreaTable from "../features/areas/AreaTable";

function Areas() {
  return (
    <>
      <Row type="horizontal">
        <Heading as="h1">All Areas</Heading>
      </Row>

      <Row>
        <AreaTable />
      </Row>
    </>
  );
}

export default Areas;
