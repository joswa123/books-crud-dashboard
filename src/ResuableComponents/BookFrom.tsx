import React from "react";
import { useForm, type SubmitHandler, Controller } from "react-hook-form";
import { Dropdown } from "../ResuableComponents/DropDown"; // your reusable Dropdown component

export type BookFormInputs = {
  title: string;
  author: string;
  publishedYear: number;
  genre: string;
  status: "Available" | "Issued";
};

interface BookFormProps {
  defaultValues?: BookFormInputs; // for edit mode
  onSubmit: (data: BookFormInputs) => void;
}

export const BookForm: React.FC<BookFormProps> = ({ defaultValues, onSubmit }) => {
  const { register, handleSubmit, control, formState: { errors } } = useForm<BookFormInputs>({
    defaultValues: defaultValues || {
      title: "",
      author: "",
      publishedYear: new Date().getFullYear(),
      genre: "",
      status: "Available",
    },
  });

  const submitHandler: SubmitHandler<BookFormInputs> = (data) => {
    onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit(submitHandler)} className="space-y-4 p-4">
      <div>
        <label className="block mb-1">Title</label>
        <input
          {...register("title", { required: "Title is required" })}
          className="w-full px-4 py-2 border rounded-md"
        />
        {errors.title && <span className="text-red-500">{errors.title.message}</span>}
      </div>

      <div>
        <label className="block mb-1">Author</label>
        <input
          {...register("author", { required: "Author is required" })}
          className="w-full px-4 py-2 border rounded-md"
        />
        {errors.author && <span className="text-red-500">{errors.author.message}</span>}
      </div>

      <div>
        <label className="block mb-1">Published Year</label>
        <input
          type="number"
          {...register("publishedYear", { required: "Published year is required", valueAsNumber: true })}
          className="w-full px-4 py-2 border rounded-md"
        />
        {errors.publishedYear && <span className="text-red-500">{errors.publishedYear.message}</span>}
      </div>

      {/* Genre Dropdown */}
      <Controller
        name="genre"
        control={control}
        rules={{ required: "Genre is required" }}
        render={({ field }) => (
          <Dropdown
            label="Genre"
            value={field.value}
            onChange={field.onChange}
            options={[
              { value: "Fiction", label: "Fiction" },
              { value: "Fantasy", label: "Fantasy" },
              { value: "Romance", label: "Romance" },
              { value: "Dystopian", label: "Dystopian" },
              { value: "Adventure", label: "Adventure" },
            ]}
            placeholder="Select genre"
          />
        )}
      />
      {errors.genre && <span className="text-red-500">{errors.genre.message}</span>}

      {/* Status Dropdown */}
      <Controller
        name="status"
        control={control}
        rules={{ required: "Status is required" }}
        render={({ field }) => (
          <Dropdown
            label="Status"
            value={field.value}
            onChange={field.onChange}
            options={[
              { value: "Available", label: "Available" },
              { value: "Issued", label: "Issued" },
            ]}
            placeholder="Select status"
          />
        )}
      />
      {errors.status && <span className="text-red-500">{errors.status.message}</span>}

      <button
        type="submit"
        className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
      >
        Submit
      </button>
    </form>
  );
};
