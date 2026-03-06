import styled from "styled-components";
import Table from "../../ui/Table";
import Modal from "../../ui/Modal";
import Menus from "../../ui/Menus";
import ConfirmDelete from "../../ui/ConfirmDelete";

import { HiPencil, HiTrash, HiSquare2Stack } from "react-icons/hi2";

import CreateAreaForm from "./CreateAreaForm";
import { useDeleteArea } from "./useDeleteArea";
import { useCreateArea } from "./useCreateArea";

const Img = styled.img`
  display: block;
  width: 6.4rem;
  aspect-ratio: 3 / 2;
  object-fit: cover;
`;

const AreaName = styled.div`
  font-weight: 600;
  color: var(--color-grey-600);
`;

const Surface = styled.div`
  font-family: "Sono";
  font-weight: 500;
`;

function AreaRow({ area }) {
  const { isDeleting, removeArea } = useDeleteArea();
  const { createArea } = useCreateArea();

  const {
    id: areaId,
    name,
    description,
    surface,
    location,
    image,
    mac_address,
  } = area;

  function handleDuplicate() {
    createArea({
      name: `Copy of ${name}`,
      description,
      surface,
      location,
      image,
      mac_address: `${mac_address}-copy`,
    });
  }

  return (
    <Table.Row>
      <Img src={image} />

      <AreaName>{name}</AreaName>

      <div>{description}</div>

      <Surface>{surface} km²</Surface>

      <div>{location}</div>

      <div>
        <Modal>
          <Menus>
            <Menus.Menu>
              <Menus.Toggle id={areaId} />

              <Menus.List id={areaId}>
                {/* Duplicate */}

                <Menus.Button
                  icon={<HiSquare2Stack />}
                  onClick={handleDuplicate}
                >
                  Duplicate
                </Menus.Button>

                {/* Edit */}

                <Modal.Open opens="edit-area">
                  <Menus.Button icon={<HiPencil />}>Edit</Menus.Button>
                </Modal.Open>

                {/* Delete */}

                <Modal.Open opens="delete-area">
                  <Menus.Button icon={<HiTrash />}>Delete</Menus.Button>
                </Modal.Open>
              </Menus.List>
            </Menus.Menu>

            {/* Edit modal */}

            <Modal.Window name="edit-area">
              <CreateAreaForm areaToEdit={area} />
            </Modal.Window>

            {/* Delete modal */}

            <Modal.Window name="delete-area">
              <ConfirmDelete
                resourceName="area"
                disabled={isDeleting}
                onConfirm={() => removeArea(areaId)}
              />
            </Modal.Window>
          </Menus>
        </Modal>
      </div>
    </Table.Row>
  );
}

export default AreaRow;
