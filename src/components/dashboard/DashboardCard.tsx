import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface DashboardCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: LucideIcon;
  iconColor: string;
  bgColor: string;
}

const DashboardCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  iconColor,
  bgColor,
}: DashboardCardProps) => {
  return (
    <motion.div
      whileHover={{
        y: -5,
        scale: 1.02,
      }}
      transition={{ duration: 0.25 }}
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 p-5"
    >
      <div className="flex items-center justify-between">

        <div>
          <p className="text-sm text-gray-500">
            {title}
          </p>

          <h2 className="text-2xl font-bold mt-1">
            {value}
          </h2>

          {subtitle && (
            <p className="text-sm text-gray-400 mt-1">
              {subtitle}
            </p>
          )}
        </div>

        <div
          className={`h-14 w-14 rounded-full flex items-center justify-center ${bgColor}`}
        >
          <Icon className={iconColor} size={26} />
        </div>

      </div>
    </motion.div>
  );
};

export default DashboardCard;