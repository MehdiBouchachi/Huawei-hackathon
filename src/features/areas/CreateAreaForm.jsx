import { useForm } from "react-hook-form";
import { useCreateArea } from "./useCreateArea";
import { useUpdateArea } from "./useUpdateArea";

import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";
import Textarea from "../../ui/Textarea";
import FormRow from "../../ui/FormRow";

function CreateAreaForm({ areaToEdit = {}, onCloseModal }) {
  const { createArea, isCreating } = useCreateArea();
  const { updateArea, isUpdating } = useUpdateArea();

  const { id: editId, ...editValues } = areaToEdit;
  const isEditSession = Boolean(editId);

  const { register, handleSubmit, reset, formState } = useForm({
    defaultValues: isEditSession ? editValues : {},
  });

  const { errors } = formState;

  const isWorking = isCreating || isUpdating;

  function onSubmit(data) {
    const image = typeof data.image === "string" ? data.image : data.image[0];

    if (isEditSession)
      updateArea(
        { newAreaData: { ...data, image }, id: editId },
        {
          onSuccess: () => {
            reset();
            onCloseModal?.();
          },
        },
      );
    else
      createArea(
        { ...data, image },
        {
          onSuccess: () => {
            reset();
            onCloseModal?.();
          },
        },
      );
  }

  function onError(err) {
    console.log(err);
  }

  return (
    <Form
      onSubmit={handleSubmit(onSubmit, onError)}
      type={onCloseModal ? "modal" : "regular"}
    >
      {/* Area Name */}

      <FormRow label="Area name" error={errors?.name?.message}>
        <Input
          type="text"
          id="name"
          disabled={isWorking}
          {...register("name", {
            required: "This field is required",
          })}
        />
      </FormRow>

      {/* MAC Address */}

      <FormRow label="MAC Address" error={errors?.mac_address?.message}>
        <Input
          type="text"
          id="mac_address"
          disabled={isWorking}
          {...register("mac_address", {
            required: "MAC address is required",
          })}
        />
      </FormRow>

      {/* Surface */}

      <FormRow label="Surface (km²)" error={errors?.surface?.message}>
        <Input
          type="number"
          id="surface"
          disabled={isWorking}
          {...register("surface", {
            required: "Surface is required",
            min: {
              value: 1,
              message: "Surface must be greater than 0",
            },
          })}
        />
      </FormRow>

      {/* Location */}

      <FormRow label="Location" error={errors?.location?.message}>
        <Input
          type="text"
          id="location"
          disabled={isWorking}
          {...register("location", {
            required: "Location is required",
          })}
        />
      </FormRow>

      {/* Description */}

      <FormRow label="Description" error={errors?.description?.message}>
        <Textarea
          id="description"
          disabled={isWorking}
          {...register("description", {
            required: "Description is required",
          })}
        />
      </FormRow>

      {/* Image */}

      <FormRow label="Area image" error={errors?.image?.message}>
        <FileInput
          id="image"
          disabled={isWorking}
          accept="image/*"
          {...register("image", {
            required: isEditSession ? false : "Image is required",
          })}
        />
      </FormRow>

      {/* Buttons */}

      <FormRow>
        <Button
          variation="secondary"
          type="reset"
          onClick={() => onCloseModal?.()}
        >
          Cancel
        </Button>

        <Button disabled={isWorking}>
          {isEditSession ? "Edit Area" : "Create Area"}
        </Button>
      </FormRow>
    </Form>
  );
}

export default CreateAreaForm;
