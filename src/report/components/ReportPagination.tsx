import { IconButton, Pagination, Flex, ButtonGroup } from "@chakra-ui/react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

import { useFilter } from "../../filter/store/useFilter";

const ReportPagination = () => {
  /* =========================
  DESESTRUCTURAR STORE
  ========================= */
  const { filteredReportsMeta, setFilteredReportsSelected, fetchFilteredReports } = useFilter();

  /* =========================
  HANDLE PAGINACION
  ========================= */
  const handlePageChange = (page: number) => {
    setFilteredReportsSelected("page", page.toString());
    fetchFilteredReports();
  };

  // No mostrar si no hay meta o solo hay 1 página
  if (!filteredReportsMeta || filteredReportsMeta.totalPages <= 1) return null;

  return (
    <Flex p="2" justify="center" alignSelf="center">
      <Pagination.Root
        count={filteredReportsMeta.total} // total items
        pageSize={filteredReportsMeta.limit} // items por página
        page={filteredReportsMeta.page || 1} // página actual controlada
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

export default ReportPagination;
