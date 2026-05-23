import AccountBalanceWalletRoundedIcon from "@mui/icons-material/AccountBalanceWalletRounded";
import AutoStoriesRoundedIcon from "@mui/icons-material/AutoStoriesRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import ChecklistRoundedIcon from "@mui/icons-material/ChecklistRounded";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import InsightsRoundedIcon from "@mui/icons-material/InsightsRounded";
import PeopleOutlineRoundedIcon from "@mui/icons-material/PeopleOutlineRounded";
import RssFeedRoundedIcon from "@mui/icons-material/RssFeedRounded";
import ShowChartRoundedIcon from "@mui/icons-material/ShowChartRounded";
import TrackChangesRoundedIcon from "@mui/icons-material/TrackChangesRounded";

export interface NavItem {
  label: string;
  url: string;
  icon: React.ElementType;
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Dashboard",
    url: "/dashboard",
    icon: DashboardRoundedIcon,
  },
  {
    label: "Finance",
    url: "/finance",
    icon: AccountBalanceWalletRoundedIcon,
  },
  {
    label: "Investments",
    url: "/investments",
    icon: ShowChartRoundedIcon,
  },
  {
    label: "Info Feeder",
    url: "/info-feeder",
    icon: RssFeedRoundedIcon,
  },
  {
    label: "Life Analytics",
    url: "/analytics",
    icon: InsightsRoundedIcon,
  },
  {
    label: "Habits",
    url: "/habits",
    icon: TrackChangesRoundedIcon,
  },
  {
    label: "Calendar",
    url: "/calendar",
    icon: CalendarMonthRoundedIcon,
  },
  {
    label: "Daily Agenda",
    url: "/agenda",
    icon: ChecklistRoundedIcon,
  },
  {
    label: "Wellness",
    url: "/wellness",
    icon: FavoriteBorderRoundedIcon,
  },
  {
    label: "Relationships",
    url: "/relationships",
    icon: PeopleOutlineRoundedIcon,
  },
  {
    label: "Journal",
    url: "/journal",
    icon: AutoStoriesRoundedIcon,
  },
];
