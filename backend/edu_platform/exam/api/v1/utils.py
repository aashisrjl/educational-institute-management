def update_roll_number(roll_no, batch_no, exam_date_year):
    if roll_no:
        roll_no_list = roll_no.split("-")
        inc_no = int(roll_no_list[-1]) + 1
        updated_roll_number = str(inc_no).zfill(4)

        roll_no_list[0] = exam_date_year

        if len(roll_no_list) == 1:
            roll_no_list.extend([batch_no, updated_roll_number])
        else:
            roll_no_list[1] = batch_no
            roll_no_list[-1] = updated_roll_number

        return "-".join(roll_no_list)
    else:
        return f"{exam_date_year}-{batch_no}-0001"
