import { useState } from "react";
import { useCreateConnection } from "@/hooks";
import { enqueueSnackbar } from "notistack";
import { useNavigate } from "@tanstack/react-router";
import { Button } from "@catalyst/button";

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
}

export const NewConnection = () => {
  const [connectionName, setConnectionName] = useState("");
  const [dsn, setDsn] = useState("");
  const { mutate: createConnection, isPending } = useCreateConnection();
  const navigate = useNavigate();

  const handleNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    setConnectionName(value);
  };

  const handleDsnChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    setDsn(value);
  };

  const handleCustomCreate = async () => {
    if (!connectionName || !dsn) {
      enqueueSnackbar({
        variant: "info",
        message: "Please enter a name and dsn for this connection",
      });
      return;
    }
    createConnection(
      { dsn, name: connectionName, isSample: false },
      {
        onSuccess: () => {
          enqueueSnackbar({
            variant: "success",
            message: "Connection created",
          });
          navigate({ to: "/" });
        },
      }
    );
  };

  return (
    <div className="bg-white w-full h-full relative flex flex-col mt-16 lg:mt-0">
      <div className="flex flex-col lg:mt-0 p-4 lg:p-24">
        <div className="">
          <h2 className="text-base font-semibold leading-7 text-gray-900">
            New Connection
          </h2>
          <p className="mt-1 text-sm leading-6 text-gray-400">
            Add a new database connection
          </p>

          <div className="mt-5 max-w-2xl">
            <label
              htmlFor="name"
              className="block text-sm font-medium leading-6 text-gray-900"
            >
              Name
            </label>
            <div className="mt-2">
              <input
                type="text"
                name="name"
                id="name"
                disabled={isPending}
                autoComplete="one-time-code"
                value={connectionName}
                onChange={handleNameChange}
                placeholder="Postgres Prod"
                className={classNames(
                  isPending
                    ? "animate-pulse bg-white text-gray-400"
                    : "bg-gray-50 text-gray-900",
                  "block w-full rounded-md border-0 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-brand sm:text-sm sm:leading-6"
                )}
              />
            </div>
          </div>
        </div>

        <div className="mt-12">
          <h3 className="text-base font-medium leading-7 text-gray-900">
            Create a custom connection
          </h3>
          <p className="mt-1 text-sm leading-6 text-gray-500">
            Supported databases: PostgreSQL, MySQL, Snowflake, MS SQL Server
          </p>

          <div className="mt-5 max-w-2xl">
            <label
              htmlFor="dsn"
              className="block text-sm font-medium leading-6 text-gray-900"
            >
              Connection DSN
            </label>
            <div className="mt-2">
              <input
                type="text"
                name="dsn"
                id="dsn"
                disabled={isPending}
                value={dsn}
                onChange={handleDsnChange}
                placeholder="postgres://user:password@localhost:5432/database"
                className={classNames(
                  isPending
                    ? "animate-pulse bg-white text-gray-400"
                    : "bg-gray-50 text-gray-900",
                  "block w-full rounded-md border-0 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-brand sm:text-sm sm:leading-6"
                )}
              />
            </div>
          </div>

          <div className="mt-8">
            <Button
              className="cursor-pointer"
              onClick={handleCustomCreate}
              disabled={isPending}
            >
              Create connection
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
