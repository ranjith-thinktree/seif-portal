import React from "react";
import { Card } from "../../components/ui/card";
import { XMarkIcon } from "@heroicons/react/24/outline";

/**
 * RefurbishmentStatusCard
 *
 * Shown in the partner inbox when they click on a refurbishment status
 * notification: approved, rejected, completed, or request-submitted.
 *
 * Uses data already present in the notification object — no API call required.
 *
 * @param {Object} notification - The notification object from the inbox
 * @param {Function} onDismiss  - Callback when the dismiss / close button is clicked
 */
const RefurbishmentStatusCard = ({
  notification,
  onDismiss,
  onReviewData,
  onSubmitAcknowledgment,
  acknowledgmentLoading = false,
}) => {
  const fmtDate = (d) =>
    d
      ? new Date(d).toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        })
      : "—";

  // Derive display config from alert_type
  const getConfig = (alertType) => {
    switch (alertType) {
      case "refurbishment_approved":
        return {
          label: "Approved",
          badgeCls: "bg-blue-100 text-blue-700 border border-blue-200",
          iconCls: "text-blue-500",
          icon: (
            <svg
              className="h-10 w-10"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          ),
        };
      case "refurbishment_rejected":
        return {
          label: "Rejected",
          badgeCls: "bg-red-100 text-red-700 border border-red-200",
          iconCls: "text-red-400",
          icon: (
            <svg
              className="h-10 w-10"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          ),
        };
      case "refurbishment_completed":
        return {
          label: "Completed",
          badgeCls: "bg-green-100 text-green-700 border border-green-200",
          iconCls: "text-green-500",
          icon: (
            <svg
              className="h-10 w-10"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          ),
        };
      case "refurbishment_request_sent":
        return {
          label: "Request Sent",
          badgeCls: "bg-green-100 text-green-700 border border-green-200",
          iconCls: "text-green-600",
          icon: (
            <svg
              className="h-10 w-10"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          ),
        };
      case "refurbishment_response":
        return {
          label: "Partner Submitted",
          badgeCls: "bg-yellow-100 text-yellow-700 border border-yellow-200",
          iconCls: "text-yellow-500",
          icon: (
            <svg
              className="h-10 w-10"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
          ),
        };
      case "refurbishment_partner_acknowledgment":
        return {
          label: "Acknowledgment Received",
          badgeCls: "bg-sky-100 text-sky-800 border border-sky-300",
          iconCls: "text-sky-500",
          icon: (
            <svg
              className="h-10 w-10"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          ),
        };
      case "refurbishment_request":
        return {
          label: "Submitted",
          badgeCls: "bg-yellow-100 text-yellow-700 border border-yellow-200",
          iconCls: "text-yellow-500",
          icon: (
            <svg
              className="h-10 w-10"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
          ),
        };
      case "refurbishment_acknowledgment_due":
        return {
          label: "Action Required",
          badgeCls: "bg-purple-100 text-purple-700 border border-purple-200",
          iconCls: "text-purple-500",
          icon: (
            <svg
              className="h-10 w-10"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          ),
        };
      case "refurbishment_acknowledgment_submitted":
        return {
          label: "Acknowledgment Submitted",
          badgeCls: "bg-sky-100 text-sky-800 border border-sky-300",
          iconCls: "text-sky-500",
          icon: (
            <svg
              className="h-10 w-10"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          ),
        };
      default:
        return {
          label: "Notification",
          badgeCls: "bg-gray-100 text-gray-600 border border-gray-200",
          iconCls: "text-gray-400",
          icon: (
            <svg
              className="h-10 w-10"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
          ),
        };
    }
  };

  const isAcknowledgmentSubmitted =
    notification.alert_type === "refurbishment_acknowledgment_submitted" ||
    notification.acknowledgment_submitted === true;
  const isAcknowledgmentDue =
    notification.alert_type === "refurbishment_acknowledgment_due" &&
    !isAcknowledgmentSubmitted;
  const displayAlertType =
    isAcknowledgmentSubmitted &&
    notification.alert_type === "refurbishment_acknowledgment_due"
      ? "refurbishment_acknowledgment_submitted"
      : notification.alert_type;
  const { label, badgeCls, iconCls, icon } = getConfig(displayAlertType);

  return (
    <Card className="h-full flex flex-col bg-white border border-gray-200 shadow-sm rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="flex items-start justify-between px-6 pt-6 pb-4 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <span className={`flex-shrink-0 ${iconCls}`}>{icon}</span>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-base font-bold text-gray-900 leading-snug">
                {notification.title || "Refurbishment Update"}
              </h2>
              <span
                className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${badgeCls}`}
              >
                {label}
              </span>
            </div>
            <p className="text-xs text-gray-400">
              {fmtDate(notification.created_at)}
            </p>
          </div>
        </div>
        <button
          onClick={onDismiss}
          className="text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0 mt-0.5"
          aria-label="Close"
        >
          <XMarkIcon className="h-5 w-5" />
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 px-6 py-5 space-y-4 overflow-y-auto">
        {isAcknowledgmentDue && onSubmitAcknowledgment && (
          <div className="rounded-xl border border-purple-200 bg-purple-50 px-4 py-4 space-y-3">
            <p className="text-sm font-semibold text-purple-900">
              Your acknowledgment is required
            </p>
            <p className="text-sm text-purple-800 leading-relaxed">
              Submit your statement and supporting files here. You do not need to
              go to Past Requests.
            </p>
            <button
              type="button"
              onClick={onSubmitAcknowledgment}
              disabled={acknowledgmentLoading}
              className="w-full px-4 py-2.5 rounded-full bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold transition-colors disabled:opacity-60"
            >
              {acknowledgmentLoading ? "Opening…" : "Submit Acknowledgment"}
            </button>
          </div>
        )}

        {isAcknowledgmentSubmitted && (
          <div className="rounded-xl border border-sky-200 bg-sky-50 px-4 py-4">
            <p className="text-sm font-semibold text-sky-900">
              Acknowledgment is submitted
            </p>
            <p className="text-sm text-sky-800 leading-relaxed mt-1">
              Your acknowledgment has been received. Admin will review and
              complete the request.
            </p>
          </div>
        )}

        {/* Message */}
        <div>
          <p className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase mb-1.5">
            Details
          </p>
          <div className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3">
            <p className="text-sm text-gray-700 leading-relaxed">
              {notification.message || "No additional details available."}
            </p>
          </div>
        </div>

        {/* Remark (if any) */}
        {notification.remark && (
          <div>
            <p className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase mb-1.5">
              Remark
            </p>
            <div className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3">
              <p className="text-sm text-gray-700 leading-relaxed italic">
                {notification.remark}
              </p>
            </div>
          </div>
        )}

        {notification.alert_type === "refurbishment_approved" &&
          (() => {
            let payload = notification.payload;
            if (typeof payload === "string") {
              try {
                payload = JSON.parse(payload);
              } catch {
                payload = null;
              }
            }
            const mods = payload?.package_modifications;
            if (!mods) return null;
            return (
              <div>
                <p className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase mb-1.5">
                  Package changes
                </p>
                <div className="bg-green-50 border border-green-200 rounded-xl px-4 py-3 space-y-3">
                  {mods.removed?.length > 0 && (
                    <div>
                      <p className="text-xs font-semibold text-red-700 mb-1">
                        Removed packages
                      </p>
                      <ul className="text-sm text-gray-700 list-disc pl-5 space-y-1">
                        {mods.removed.map((pkg, idx) => (
                          <li key={`removed-${idx}`}>
                            {pkg.package_name}
                            {pkg.scope === "upgradation"
                              ? " (Upgradation)"
                              : pkg.course_name
                                ? ` (${pkg.course_name})`
                                : ""}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {mods.added?.length > 0 && (
                    <div>
                      <p className="text-xs font-semibold text-green-700 mb-1">
                        Added packages
                      </p>
                      <ul className="text-sm text-gray-700 list-disc pl-5 space-y-1">
                        {mods.added.map((pkg, idx) => (
                          <li key={`added-${idx}`}>
                            {pkg.package_name}
                            {pkg.scope === "upgradation"
                              ? " (Upgradation)"
                              : pkg.course_name
                                ? ` (${pkg.course_name})`
                                : ""}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            );
          })()}
      </div>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-gray-100 flex justify-end gap-3">
        {onReviewData && (
          <button
            onClick={onReviewData}
            className="mr-4 px-4 py-1.5 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 rounded-full transition-colors"
          >
            Review data
          </button>
        )}
        <button
          onClick={onDismiss}
          className="text-sm font-medium text-gray-500 hover:text-gray-800 transition-colors"
        >
          Dismiss
        </button>
      </div>
    </Card>
  );
};

export default RefurbishmentStatusCard;
