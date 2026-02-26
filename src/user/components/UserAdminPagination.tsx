import { IconButton, Pagination, Flex, ButtonGroup } from "@chakra-ui/react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

import { useFilter } from "../../filter/store/useFilter";

const UserAdminPagination = () => {
  /* =========================
  DESESTRUCTURAR STORE
  ========================= */
  const { filteredAdminUsersMeta, setAdminUsersSelected, fetchFilteredAdminUsers } = useFilter();

  /* =========================
  HANDLE PAGINACION
  ========================= */
  const handlePageChange = (page: number) => {
    setAdminUsersSelected("page", page.toString());
    fetchFilteredAdminUsers();
  };

  // No mostrar si no hay meta o solo hay 1 página
  if (!filteredAdminUsersMeta || filteredAdminUsersMeta.totalPages <= 1) return null;

  return (
    <Flex p="2" justify="center" alignSelf="center">
      <Pagination.Root
        count={filteredAdminUsersMeta.total} // total items
        pageSize={filteredAdminUsersMeta.limit} // items por página
        page={filteredAdminUsersMeta.page || 1} // página actual controlada
        siblingCount={3} // cantidad de páginas alrededor del activo
        onPageChange={(details) => handlePageChange(details.page)}>
        <ButtonGroup variant="ghost" size="sm">
          <Pagination.PrevTrigger asChild>
            <IconButton aria-label="Previous page">
              <LuChevronLeft />
            </IconButton>
          </Pagination.PrevTrigger>

          <Pagination.Items
            render={(page) => (
              <IconButton
                key={page.value}
                variant={{ base: "ghost", _selected: "outline" }}
                onClick={() => handlePageChange(page.value)}
                aria-label={`Page ${page.value}`}>
                {page.value}
              </IconButton>
            )}
          />

          <Pagination.NextTrigger asChild>
            <IconButton aria-label="Next page">
              <LuChevronRight />
            </IconButton>
          </Pagination.NextTrigger>
        </ButtonGroup>
      </Pagination.Root>
    </Flex>
  );
};

export default UserAdminPagination;
