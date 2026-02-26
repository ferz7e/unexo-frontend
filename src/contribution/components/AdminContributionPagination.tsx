import { IconButton, Pagination, Flex, ButtonGroup } from "@chakra-ui/react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

import { useFilter } from "../../filter/store/useFilter";

const AdminContributionPagination = () => {
  /* =========================
  DESESTRUCTURAR STORE
  ========================= */
  const { filteredAdminMeta, setAdminSelected, fetchFilteredAdminContributions } = useFilter();

  /* =========================
  HANDLE PAGINACION
  ========================= */
  const handlePageChange = (page: number) => {
    setAdminSelected("page", page.toString());
    fetchFilteredAdminContributions();
  };

  // No mostrar si no hay meta o solo hay 1 página
  if (!filteredAdminMeta || filteredAdminMeta.totalPages <= 1) return null;

  return (
    <Flex p="2" justify="center" alignSelf="center">
      <Pagination.Root
        count={filteredAdminMeta.total} // total items
        pageSize={filteredAdminMeta.limit} // items por página
        page={filteredAdminMeta.page || 1} // página actual controlada
        siblingCount={3} // cantidad de páginas alrededor del activo
        onPageChange={(details) => handlePageChange(details.page)}>
        <ButtonGroup variant="ghost" size="sm">
          <Pagination.PrevTrigger asChild>
            <IconButton>
              <LuChevronLeft />
            </IconButton>
          </Pagination.PrevTrigger>

          <Pagination.Items
            render={(page) => (
              <IconButton
                variant={{ base: "ghost", _selected: "outline" }}
                onClick={() => handlePageChange(page.value)}>
                {page.value}
              </IconButton>
            )}
          />

          <Pagination.NextTrigger asChild>
            <IconButton>
              <LuChevronRight />
            </IconButton>
          </Pagination.NextTrigger>
        </ButtonGroup>
      </Pagination.Root>
    </Flex>
  );
};

export default AdminContributionPagination;
